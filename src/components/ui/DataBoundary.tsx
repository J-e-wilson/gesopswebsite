import type { ReactNode } from 'react';
import type { TableState } from '../../hooks/useApiTable';

function Notice({ title, body }: { title: string; body: string }) {
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <h2 className="font-display text-lg font-semibold text-ink">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-500">{body}</p>
    </div>
  );
}

interface DataBoundaryProps<T> {
  state: TableState<T>;
  /** Skeleton matching the shape of the real content — never a generic spinner. */
  loading: ReactNode;
  /** Shown when the query succeeded but returned zero rows. Optional: some
   * lists (e.g. always-seeded zones) never render empty in practice. */
  empty?: ReactNode;
  children: (data: T[]) => ReactNode;
}

/** Wraps a useApiTable() result and renders the right state — loading, error, empty, or ready — so every page handles all of them without repeating the branching. */
export function DataBoundary<T>({ state, loading, empty, children }: DataBoundaryProps<T>) {
  if (state.status === 'loading') return <>{loading}</>;
  if (state.status === 'error') {
    return <Notice title="Couldn't load this content" body="Something went wrong reaching the content service. Please refresh, or try again shortly." />;
  }
  if (state.data.length === 0 && empty) return <>{empty}</>;
  return <>{children(state.data)}</>;
}
