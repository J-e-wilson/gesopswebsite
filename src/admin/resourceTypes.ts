import type { Icon } from '@phosphor-icons/react';

export type FieldType = 'text' | 'textarea' | 'number' | 'checkbox' | 'date' | 'select' | 'relation' | 'file';

export interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  help?: string;
  /** Shorter heading for the table/card column, when the full form label (e.g. a descriptive checkbox sentence) is too long to repeat as a header. Defaults to `label`. */
  columnLabel?: string;
  /** 'select' only: fixed choices. */
  options?: { value: string; label: string }[];
  /** 'relation' only: pull options from another table (id -> labelField). */
  relation?: { table: string; labelField: string };
  /** 'file' only: which storage bucket to upload into. */
  bucket?: 'documents' | 'photos';
  /** Show this field's column in the list table. Defaults to true for non-textarea/file fields. */
  showInList?: boolean;
}

export interface ResourceConfig {
  /** URL slug under /admin (e.g. "board" -> /admin/board) — also what the
   * frontend sends the PHP API as ?resource=. The API's own whitelist in
   * api/lib/resources.php is authoritative for the table/column mapping;
   * `table` here is documentation only, kept in sync by hand. */
  key: string;
  table: string;
  label: string;
  singularLabel: string;
  /** One-line description shown on the dashboard's summary card. */
  description: string;
  icon: Icon;
  fields: FieldConfig[];
  /** Column used to sort the list and to renumber on move-up/move-down. Defaults to 'sort_order'. */
  orderBy?: string;
  /** Field shown as the row's primary label in the list table. */
  titleField: string;
}
