import { useState } from 'react';
import type { FormEvent } from 'react';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { FieldLabel, Input, Textarea, Select } from '../../components/ui/Field';
import { FileUploadField } from './FileUploadField';
import { api } from '../../lib/api';
import type { ResourceConfig } from '../resourceTypes';

type Row = Record<string, unknown> & { id: number };
type RowValues = Record<string, string | number | boolean | null>;
type RelationMaps = Record<string, Map<number, string>>;

function valuesFromRow(fields: ResourceConfig['fields'], row: Row | null): RowValues {
  const values: RowValues = {};
  for (const f of fields) {
    if (row) {
      values[f.key] = row[f.key] as string | number | boolean | null;
    } else {
      values[f.key] = f.type === 'checkbox' ? false : '';
    }
  }
  return values;
}

interface ResourceFormModalProps {
  resource: ResourceConfig;
  resourceKey: string;
  row: Row | null; // null = creating a new record
  relations: RelationMaps;
  onClose: () => void;
  onSaved: () => void;
  /** "Delete" was clicked — the caller owns confirming and performing it
   * (the same confirm modal the table's own delete button uses), so this
   * form just closes itself and hands off. */
  onRequestDelete: () => void;
}

export function ResourceFormModal({ resource, resourceKey, row, relations, onClose, onSaved, onRequestDelete }: ResourceFormModalProps) {
  const isNew = row === null;
  const [values, setValues] = useState<RowValues>(() => valuesFromRow(resource.fields, row));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // A file field uploads to the server the instant a file is picked — well
  // before Save is clicked — so it's easy to assume the change already stuck.
  // Track dirtiness so closing any other way (backdrop, Escape, the × button)
  // confirms first, rather than silently discarding an upload that already happened.
  const [dirty, setDirty] = useState(false);

  function setField(key: string, value: string | number | boolean | null) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
  }

  function handleClose() {
    if (dirty && !window.confirm('Discard unsaved changes?')) return;
    onClose();
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload: RowValues = {};
    for (const field of resource.fields) {
      let v = values[field.key];
      if (field.type === 'number' && typeof v === 'string') v = v === '' ? null : Number(v);
      if ((field.type === 'text' || field.type === 'textarea' || field.type === 'file') && v === '') v = field.required ? v : null;
      if (field.type === 'date' && v === '') v = null;
      payload[field.key] = v ?? null;
    }

    try {
      if (isNew) {
        await api.post(`resource.php?resource=${resourceKey}`, payload);
      } else {
        await api.put(`resource.php?resource=${resourceKey}&id=${row.id}`, payload);
      }
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal open onClose={handleClose} title={isNew ? `New ${resource.singularLabel}` : `Edit ${resource.singularLabel}`}>
      <form onSubmit={handleSubmit} className="space-y-5">
        {resource.fields.map((field) => (
          <div key={field.key}>
            <FieldLabel htmlFor={field.key}>
              {field.label}
              {field.required && <span className="text-red-500"> *</span>}
            </FieldLabel>

            {field.type === 'textarea' && (
              <Textarea id={field.key} rows={4} required={field.required} value={(values[field.key] as string) ?? ''} onChange={(e) => setField(field.key, e.target.value)} />
            )}

            {(field.type === 'text' || field.type === 'number' || field.type === 'date') && (
              <Input
                id={field.key}
                type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
                required={field.required}
                value={(values[field.key] as string | number) ?? ''}
                onChange={(e) => setField(field.key, e.target.value)}
              />
            )}

            {field.type === 'checkbox' && (
              <input
                id={field.key}
                type="checkbox"
                checked={Boolean(values[field.key])}
                onChange={(e) => setField(field.key, e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-500"
              />
            )}

            {field.type === 'select' && (
              <Select id={field.key} required={field.required} value={(values[field.key] as string) ?? ''} onChange={(e) => setField(field.key, e.target.value)}>
                <option value="" disabled>
                  Select…
                </option>
                {field.options?.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
            )}

            {field.type === 'relation' && (
              <Select
                id={field.key}
                required={field.required}
                value={values[field.key] != null ? String(values[field.key]) : ''}
                onChange={(e) => setField(field.key, Number(e.target.value))}
              >
                <option value="" disabled>
                  Select…
                </option>
                {[...(relations[field.key]?.entries() ?? [])].map(([id, label]) => (
                  <option key={id} value={id}>
                    {label}
                  </option>
                ))}
              </Select>
            )}

            {field.type === 'file' && field.bucket && (
              <FileUploadField id={field.key} bucket={field.bucket} value={(values[field.key] as string) ?? ''} onChange={(url) => setField(field.key, url)} />
            )}

            {field.help && <p className="mt-1.5 text-xs text-gray-500">{field.help}</p>}
          </div>
        ))}

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex items-center justify-between border-t border-gray-100 pt-5">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </Button>
          {!isNew && (
            <button type="button" onClick={onRequestDelete} disabled={saving} className="text-sm font-medium text-red-600 hover:text-red-700">
              Delete
            </button>
          )}
        </div>
      </form>
    </Modal>
  );
}
