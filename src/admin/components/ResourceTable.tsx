import { useMemo, useState } from 'react';
import { PencilSimple, Trash, CaretUp, CaretDown, MagnifyingGlass, CaretLeft, CaretRight, Image as ImageIcon } from '@phosphor-icons/react';
import type { FieldConfig, ResourceConfig } from '../resourceTypes';

type Row = Record<string, unknown> & { id: number };
type RelationMaps = Record<string, Map<number, string>>;

const PAGE_SIZES = [10, 25, 50, 'All'] as const;
type PageSize = (typeof PAGE_SIZES)[number];

function formatDate(value: string) {
  const d = new Date(value + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function cellValue(row: Row, field: FieldConfig, relations: RelationMaps): string {
  const raw = row[field.key];
  if (field.type === 'checkbox') return raw ? 'Yes' : 'No';
  if (field.type === 'relation') {
    const map = relations[field.key];
    const label = map?.get(Number(raw));
    return label ?? '—';
  }
  if (field.type === 'date') return raw ? formatDate(String(raw)) : '—';
  if (raw === null || raw === undefined || raw === '') return '—';
  return String(raw);
}

function Thumbnail({ src }: { src: string | null | undefined }) {
  if (!src) {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-400">
        <ImageIcon size={16} weight="bold" />
      </span>
    );
  }
  return <img src={src} alt="" className="h-9 w-9 shrink-0 rounded-lg object-cover" />;
}

interface ResourceTableProps {
  resource: ResourceConfig;
  rows: Row[];
  relations: RelationMaps;
  onEdit: (row: Row) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  /** A reorder PUT is in flight — disable the move buttons so a fast run of
   * clicks can't fire overlapping, unsynchronized swaps (see ResourcePage's
   * `move`). */
  moving: boolean;
  onDelete: (row: Row) => void;
}

export function ResourceTable({ resource, rows, relations, onEdit, onMove, moving, onDelete }: ResourceTableProps) {
  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState<PageSize>(25);
  const [page, setPage] = useState(0);

  const columns = resource.fields.filter((f) => f.key !== resource.titleField && f.showInList !== false && f.type !== 'textarea' && f.type !== 'file');
  const photoField = resource.fields.find((f) => f.type === 'file' && f.bucket === 'photos');

  const searchableFields = [resource.fields.find((f) => f.key === resource.titleField), ...columns].filter((f): f is FieldConfig => Boolean(f));

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) => searchableFields.some((field) => cellValue(row, field, relations).toLowerCase().includes(q) || String(row[field.key] ?? '').toLowerCase().includes(q)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rows, search, relations]);

  const pageCount = pageSize === 'All' ? 1 : Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const visible = pageSize === 'All' ? filtered : filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  function updateSearch(value: string) {
    setSearch(value);
    setPage(0);
  }

  function updatePageSize(size: PageSize) {
    setPageSize(size);
    setPage(0);
  }

  // Reordering always acts on the true, unfiltered list order — a row's "up"
  // neighbor while searching may not be visible, but the move is still real.
  // Disabled while a search is active so the effect on hidden rows isn't confusing.
  function realIndex(row: Row) {
    return rows.findIndex((r) => r.id === row.id);
  }

  const rangeStart = filtered.length === 0 ? 0 : safePage * (pageSize === 'All' ? filtered.length : pageSize) + 1;
  const rangeEnd = pageSize === 'All' ? filtered.length : Math.min(filtered.length, safePage * pageSize + pageSize);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
      {/* Toolbar: search + page size */}
      <div className="flex flex-col gap-3 border-b border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-xs">
          <MagnifyingGlass size={16} weight="bold" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => updateSearch(e.target.value)}
            placeholder={`Search ${resource.label.toLowerCase()}…`}
            aria-label={`Search ${resource.label}`}
            className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm text-ink transition-[border-color,box-shadow] duration-150 ease-emil-out focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/15"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">
            {filtered.length === 0 ? 'No records' : `${rangeStart}–${rangeEnd} of ${filtered.length}`}
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-gray-100 p-1" role="group" aria-label="Rows per page">
            {PAGE_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => updatePageSize(size)}
                aria-pressed={pageSize === size}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-emil-out ${
                  pageSize === size ? 'bg-white text-ink shadow-sm' : 'text-gray-600 hover:text-ink'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm text-gray-500">No {resource.label.toLowerCase()} match &ldquo;{search}&rdquo;.</p>
        </div>
      ) : (
        <>
          {/* Table: sm and up */}
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/60">
                  <th className="w-16 px-4 py-3">
                    <span className="sr-only">Reorder</span>
                  </th>
                  {photoField && (
                    <th className="w-16 px-4 py-3">
                      <span className="sr-only">{photoField.label}</span>
                    </th>
                  )}
                  <th className="px-4 py-3 font-medium text-gray-500">{resource.fields.find((f) => f.key === resource.titleField)?.label ?? 'Name'}</th>
                  {columns.map((col) => (
                    <th key={col.key} className="px-4 py-3 font-medium text-gray-500">
                      {col.columnLabel ?? col.label}
                    </th>
                  ))}
                  <th className="w-24 px-4 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {visible.map((row) => {
                  const i = realIndex(row);
                  return (
                    <tr key={row.id} className="group hover:bg-gray-50/60">
                      <td className="px-4 py-3">
                        <div className="flex flex-col">
                          <button
                            type="button"
                            onClick={() => onMove(i, -1)}
                            disabled={!!search || moving || i === 0}
                            title={search ? 'Clear search to reorder' : undefined}
                            className="text-gray-400 hover:text-ink disabled:opacity-30"
                            aria-label="Move up"
                          >
                            <CaretUp size={14} weight="bold" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onMove(i, 1)}
                            disabled={!!search || moving || i === rows.length - 1}
                            title={search ? 'Clear search to reorder' : undefined}
                            className="text-gray-400 hover:text-ink disabled:opacity-30"
                            aria-label="Move down"
                          >
                            <CaretDown size={14} weight="bold" />
                          </button>
                        </div>
                      </td>
                      {photoField && (
                        <td className="px-4 py-3">
                          <Thumbnail src={row[photoField.key] as string | null} />
                        </td>
                      )}
                      <td className="max-w-xs truncate px-4 py-3 font-medium text-ink">{String(row[resource.titleField] ?? '—')}</td>
                      {columns.map((col) => (
                        <td key={col.key} className="max-w-xs truncate px-4 py-3 text-gray-600">
                          {cellValue(row, col, relations)}
                        </td>
                      ))}
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1 opacity-0 transition-opacity duration-150 ease-emil-out group-hover:opacity-100 group-focus-within:opacity-100">
                          <button
                            type="button"
                            onClick={() => onEdit(row)}
                            className="rounded-lg p-1.5 text-brand-700 hover:bg-brand-50"
                            aria-label={`Edit ${String(row[resource.titleField] ?? resource.singularLabel)}`}
                          >
                            <PencilSimple size={15} weight="bold" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(row)}
                            className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                            aria-label={`Delete ${String(row[resource.titleField] ?? resource.singularLabel)}`}
                          >
                            <Trash size={15} weight="bold" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Cards: below sm */}
          <ul className="divide-y divide-gray-100 sm:hidden">
            {visible.map((row) => {
              const i = realIndex(row);
              return (
                <li key={row.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <button type="button" onClick={() => onEdit(row)} className="flex min-w-0 flex-1 items-start gap-3 text-left">
                      {photoField && <Thumbnail src={row[photoField.key] as string | null} />}
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium text-ink">{String(row[resource.titleField] ?? '—')}</div>
                        <dl className="mt-1.5 space-y-0.5">
                        {columns.map((col) => (
                          <div key={col.key} className="flex gap-1.5 text-xs">
                            <dt className="shrink-0 text-gray-400">{col.columnLabel ?? col.label}:</dt>
                            <dd className="truncate text-gray-600">{cellValue(row, col, relations)}</dd>
                          </div>
                        ))}
                      </dl>
                      </div>
                    </button>
                    <div className="flex shrink-0 flex-col items-center gap-1">
                      <div className="flex gap-0.5">
                        <button type="button" onClick={() => onMove(i, -1)} disabled={!!search || moving || i === 0} className="p-1 text-gray-400 disabled:opacity-30" aria-label="Move up">
                          <CaretUp size={16} weight="bold" />
                        </button>
                        <button type="button" onClick={() => onMove(i, 1)} disabled={!!search || moving || i === rows.length - 1} className="p-1 text-gray-400 disabled:opacity-30" aria-label="Move down">
                          <CaretDown size={16} weight="bold" />
                        </button>
                      </div>
                      <div className="flex gap-0.5">
                        <button type="button" onClick={() => onEdit(row)} className="p-1 text-brand-700" aria-label="Edit">
                          <PencilSimple size={16} weight="bold" />
                        </button>
                        <button type="button" onClick={() => onDelete(row)} className="p-1 text-red-600" aria-label="Delete">
                          <Trash size={16} weight="bold" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {pageCount > 1 && (
            <div className="flex items-center justify-between border-t border-gray-100 px-4 py-3">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={safePage === 0}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-30"
              >
                <CaretLeft size={14} weight="bold" />
                Previous
              </button>
              <span className="text-xs text-gray-500">
                Page {safePage + 1} of {pageCount}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                disabled={safePage >= pageCount - 1}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-30"
              >
                Next
                <CaretRight size={14} weight="bold" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
