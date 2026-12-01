import type { Doc, DocGroup } from '../components/sections/DocumentList';

interface Groupable {
  group_label: string;
  title: string;
}

/**
 * Folds flat, sort_order-ordered rows into the DocGroup[] shape DocumentList
 * renders. Group order follows first-appearance order in the input (which is
 * already sort_order-ascending from useApiTable), not alphabetical — so
 * newest-first groupings like "2020 - 2025" before "2016 - 2020" stay put.
 */
export function groupDocuments<T extends Groupable>(rows: T[], toDoc: (row: T) => Omit<Doc, never>): DocGroup[] {
  const groups: DocGroup[] = [];
  const byLabel = new Map<string, DocGroup>();

  for (const row of rows) {
    let group = byLabel.get(row.group_label);
    if (!group) {
      group = { label: row.group_label, docs: [] };
      byLabel.set(row.group_label, group);
      groups.push(group);
    }
    group.docs.push(toDoc(row));
  }

  return groups;
}
