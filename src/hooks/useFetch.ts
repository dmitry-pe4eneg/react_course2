import { useEffect, useState } from 'react';

export interface FetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  status: number | null;
}

interface FetchResult<T> {
  url: string;
  data: T | null;
  error: string | null;
  status: number | null;
}

const IDLE_STATE = {
  data: null,
  isLoading: false,
  error: null,
  status: null,
} as const;

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<FetchResult<T> | null> {
  try {
    const response = await fetch(url, { signal });
    let json: unknown = null;
    try {
      json = await response.json();
    } catch {
      json = null;
    }

    const apiError: string | null = response.ok
      ? null
      : typeof json === 'object' && json !== null && 'error' in json && json.error !== undefined
        ? String(json.error)
        : `Request failed with status ${response.status}`;

    return {
      url,
      data: json as T,
      error: apiError,
      status: response.status,
    };
  } catch (err: unknown) {
    console.log(`error :`);
    console.log(err);
    if (err instanceof DOMException && err.name === 'AbortError') {
      return null;
    }
    const message = err instanceof Error ? err.message : 'Unknown error';
    return { url, data: null, error: message, status: null };
  }
}

export function useFetch<T>(url: string | null): FetchState<T> {
  const [result, setResult] = useState<FetchResult<T> | null>(null);

  useEffect(() => {
    if (url === null) {
      return;
    }
    const controller = new AbortController();

    void fetchJson<T>(url, controller.signal).then((res) => {
      if (res !== null && !controller.signal.aborted) {
        setResult(res);
      }
    });

    return () => controller.abort();
  }, [url]);

  if (url === null) {
    return IDLE_STATE;
  }
  if (result === null || result.url !== url) {
    return { ...IDLE_STATE, data: result?.data ?? null, isLoading: true };
  }
  return {
    data: result.data,
    isLoading: false,
    error: result.error,
    status: result.status,
  };
}
