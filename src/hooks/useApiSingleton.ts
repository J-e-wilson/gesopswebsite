import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export type SingletonState<T> =
  | { status: 'loading'; data: null; error: null }
  | { status: 'error'; data: null; error: string }
  | { status: 'ready'; data: T; error: null };

/** Fetches a single-row API resource (e.g. the hero banner) — the singleton counterpart to useApiTable. */
export function useApiSingleton<T>(path: string): SingletonState<T> {
  const [state, setState] = useState<SingletonState<T>>({ status: 'loading', data: null, error: null });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading', data: null, error: null });

    api
      .get<T>(path)
      .then((data) => {
        if (!cancelled) setState({ status: 'ready', data, error: null });
      })
      .catch((err: Error) => {
        if (!cancelled) setState({ status: 'error', data: null, error: err.message });
      });

    return () => {
      cancelled = true;
    };
  }, [path]);

  return state;
}
