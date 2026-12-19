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

class HttpError extends Error {
  readonly status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

function resolveHttpErrorMessage(status: number, json: unknown): string {
  if (typeof json === 'object' && json !== null && 'error' in json && json.error !== undefined) {
    return String(json.error);
  }

  if (status === 404) {
    return 'Not found (404)';
  }
  if (status >= 400 && status < 500) {
    return `Client error (${status})`;
  }
  if (status >= 500 && status < 600) {
    return `Server error (${status})`;
  }

  return `Request failed with status ${status}`;
}

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<FetchResult<T> | null> {
  try {
    const response = await fetch(url, { signal });
    let json: unknown = null;
    let error: string | null = null;
    try {
      json = await response.json();
    } catch {
      json = null;
      error = 'Wrong format';
    }

    if (!response.ok) {
      throw new HttpError(resolveHttpErrorMessage(response.status, json), response.status);
    }

    return {
      url,
      data: json as T,
      error: error,
      status: response.status,
    };
  } catch (err: unknown) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return null;
    }

    return {
      url,
      data: null,
      error: err instanceof Error ? err.message : 'Unknown error',
      status: err instanceof HttpError ? err.status : null,
    };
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
    return { ...IDLE_STATE, data: null, isLoading: true };
  }
  return {
    data: result.data,
    isLoading: false,
    error: result.error,
    status: result.status,
  };
}
