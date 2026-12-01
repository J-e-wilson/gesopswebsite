import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export type TableState<T> =
  | { status: 'loading'; data: null; error: null }
  | { status: 'error'; data: null; error: string }
  | { status: 'ready'; data: T[]; error: null };

/** Fetches every row of a resource from the PHP API for the public site. */
export function useApiTable<T>(resource: string): TableState<T> {
  const [state, setState] = useState<TableState<T>>({ status: 'loading', data: null, error: null });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading', data: null, error: null });

    api
      .get<T[]>(`resource.php?resource=${resource}`)
      .then((data) => {
        if (!cancelled) setState({ status: 'ready', data, error: null });
      })
      .catch((err: Error) => {
        if (!cancelled) setState({ status: 'error', data: null, error: err.message });
      });

    return () => {
      cancelled = true;
    };
  }, [resource]);

  return state;
}
