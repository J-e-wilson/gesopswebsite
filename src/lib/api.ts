/**
 * Thin fetch wrapper around the PHP API. Always same-origin (`/api/...`) —
 * the Vite dev server proxies it to PHP locally (vite.config.ts), and Apache
 * serves both from the same domain in production — so no base URL or CORS
 * handling is needed here.
 */

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api/${path}`, {
    ...init,
    credentials: 'include',
    headers: init?.body && !(init.body instanceof FormData) ? { 'Content-Type': 'application/json', ...init.headers } : init?.headers,
  });

  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    // Empty body (e.g. a 204) — leave body as null.
  }

  if (!res.ok) {
    const message = (body && typeof body === 'object' && 'error' in body && typeof body.error === 'string') ? body.error : `Request failed (${res.status})`;
    throw new Error(message);
  }
  return body as T;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, data: unknown) => request<T>(path, { method: 'POST', body: JSON.stringify(data) }),
  put: <T>(path: string, data: unknown) => request<T>(path, { method: 'PUT', body: JSON.stringify(data) }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
  upload: <T>(path: string, formData: FormData) => request<T>(path, { method: 'POST', body: formData }),
};
