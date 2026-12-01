import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Plus } from '@phosphor-icons/react';
import { api } from '../../lib/api';
import { Button } from '../../components/ui/Button';
import { ConfirmModal } from '../../components/ui/ConfirmModal';
import { getResource } from '../resources';
import { ResourceTable } from './ResourceTable';
import { ResourceFormModal } from './ResourceFormModal';

type Row = Record<string, unknown> & { id: number };
type RelationMaps = Record<string, Map<number, string>>;
type ModalState = { mode: 'new' } | { mode: 'edit'; row: Row } | null;

export default function ResourcePage() {
  const { resourceKey } = useParams<{ resourceKey: string }>();
  const resource = resourceKey ? getResource(resourceKey) : undefined;
  const [rows, setRows] = useState<Row[] | null>(null);
  const [relations, setRelations] = useState<RelationMaps>({});
  const [error, setError] = useState<string | null>(null);
  const [modal, setModal] = useState<ModalState>(null);
  // Guards against overlapping reorder requests: each move computes its swap
  // from the current `rows` closure and fires two PUTs, but nothing stopped a
  // second move (e.g. a real admin clicking "up" several times fast) from
  // starting before the first's PUTs landed — those unsynchronized concurrent
  // writes could reach the server out of order and leave every row with the
  // same sort_order. `moving` (state) disables the buttons for the UI; a
  // second click landing in the SAME tick — before React has re-rendered with
  // that state — would still slip through a state-only guard, since setState
  // doesn't take effect until the next render. movingRef is the real,
  // synchronous lock: it's set the instant a move starts, so any click that
  // fires before the first move's `await` even yields sees it immediately.
  const movingRef = useRef(false);
  const [moving, setMoving] = useState(false);
  // Row a delete is pending confirmation for — set by either the table's own
  // delete button or the edit form's "Delete" link, so both trigger the same
  // confirm modal instead of each doing their own thing.
  const [confirmDeleteRow, setConfirmDeleteRow] = useState<Row | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function reload() {
    if (!resourceKey) return;
    try {
      const data = await api.get<Row[]>(`resource.php?resource=${resourceKey}`);
      setRows(data);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  useEffect(() => {
    setRows(null);
    setError(null);
    setRelations({});
    setModal(null);
    reload();

    if (resource) {
      for (const field of resource.fields) {
        if (field.type !== 'relation' || !field.relation) continue;
        api
          .get<{ id: number; label: string }[]>(`resource.php?relation=${field.relation.table}`)
          .then((opts) => {
            setRelations((prev) => ({ ...prev, [field.key]: new Map(opts.map((o) => [o.id, o.label])) }));
          })
          .catch(() => {
            // Non-critical: the table shows "—" and the form's select stays empty.
          });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resourceKey]);

  if (!resource) return <p className="text-sm text-gray-600">Unknown resource.</p>;

  async function move(index: number, direction: -1 | 1) {
    if (!rows || movingRef.current) return;
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const a = rows[index];
    const b = rows[target];
    const orderBy = resource!.orderBy ?? 'sort_order';
    const aOrder = a[orderBy];
    const bOrder = b[orderBy];

    // Swap array position AND each row's own sort_order field together — a
    // second move fired before this one's reload() (e.g. clicking "up"
    // several times) computes its swap straight from this local `rows`
    // state, not from the server. Repositioning without updating the field
    // left stale sort_order values in place, so that next move read the
    // pre-swap numbers and wrote duplicates.
    const next = [...rows];
    next[index] = { ...b, [orderBy]: aOrder };
    next[target] = { ...a, [orderBy]: bOrder };
    setRows(next);
    movingRef.current = true;
    setMoving(true);

    try {
      await Promise.all([
        api.put(`resource.php?resource=${resourceKey}&id=${a.id}`, { [orderBy]: bOrder }),
        api.put(`resource.php?resource=${resourceKey}&id=${b.id}`, { [orderBy]: aOrder }),
      ]);
    } catch (err) {
      setError((err as Error).message);
      reload();
    } finally {
      movingRef.current = false;
      setMoving(false);
    }
  }

  function closeModal() {
    setModal(null);
  }

  function afterSave() {
    closeModal();
    reload();
  }

  /** Opens the confirm dialog for a row — called from the table's delete
   * button directly, or from the edit form's "Delete" link (which closes
   * itself first so only one modal is ever open at a time). */
  function requestDelete(row: Row) {
    setModal(null);
    setError(null);
    setConfirmDeleteRow(row);
  }

  async function confirmDelete() {
    if (!resourceKey || !confirmDeleteRow) return;
    setDeleting(true);
    try {
      await api.delete(`resource.php?resource=${resourceKey}&id=${confirmDeleteRow.id}`);
      setConfirmDeleteRow(null);
      reload();
    } catch (err) {
      setError((err as Error).message);
      setConfirmDeleteRow(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">{resource.label}</h1>
          <p className="mt-1 text-sm text-gray-500">{resource.description}</p>
        </div>
        <Button size="sm" onClick={() => setModal({ mode: 'new' })} className="shrink-0">
          <Plus size={16} weight="bold" />
          Add {resource.singularLabel}
        </Button>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      {!rows ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 p-10 text-center">
          <p className="text-sm text-gray-500">No {resource.label.toLowerCase()} yet.</p>
        </div>
      ) : (
        <ResourceTable
          key={resourceKey}
          resource={resource}
          rows={rows}
          relations={relations}
          onEdit={(row) => setModal({ mode: 'edit', row })}
          onMove={move}
          moving={moving}
          onDelete={requestDelete}
        />
      )}

      {modal && (
        <ResourceFormModal
          resource={resource}
          resourceKey={resourceKey!}
          row={modal.mode === 'edit' ? modal.row : null}
          relations={relations}
          onClose={closeModal}
          onSaved={afterSave}
          onRequestDelete={() => modal.mode === 'edit' && requestDelete(modal.row)}
        />
      )}

      <ConfirmModal
        open={confirmDeleteRow !== null}
        title={`Delete this ${resource.singularLabel.toLowerCase()}?`}
        confirmLabel="Delete"
        busyLabel="Deleting…"
        danger
        busy={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setConfirmDeleteRow(null)}
      >
        This can&rsquo;t be undone{confirmDeleteRow ? <> — &ldquo;{String(confirmDeleteRow[resource.titleField] ?? 'this item')}&rdquo; will be permanently removed.</> : '.'}
      </ConfirmModal>
    </div>
  );
}
