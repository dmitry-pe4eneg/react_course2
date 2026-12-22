import { renderHook, waitFor } from '@testing-library/react';
import { useFetch } from './useFetch';

function mockResponse(options: {
  ok: boolean;
  status: number;
  json?: () => Promise<unknown>;
}): Response {
  return {
    ok: options.ok,
    status: options.status,
    json: options.json ?? (async () => ({})),
  } as Response;
}

describe('useFetch', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns idle state and does not call fetch when url == null', () => {
    const { result } = renderHook(() => useFetch<unknown>(null));

    expect(result.current).toEqual({
      data: null,
      isLoading: false,
      error: null,
      status: null,
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('fetch with status 200, OK, json', async () => {
    const payload = { id: 1, name: 'Rick' };
    fetchMock.mockResolvedValueOnce(
      mockResponse({
        ok: true,
        status: 200,
        json: async () => payload,
      }),
    );

    const { result } = renderHook(() => useFetch<typeof payload>('/api/character/1'));

    expect(result.current).toEqual({
      data: null,
      isLoading: true,
      error: null,
      status: null,
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current).toEqual({
      data: payload,
      isLoading: false,
      error: null,
      status: 200,
    });
    // expect(fetchMock).toHaveBeenCalledTimes(1);
    // expect(fetchMock).toHaveBeenCalledWith('/api/character/1', {
    //   signal: expect.any(AbortSignal),
    // });
  });

  it('fetch with status 4XX, NOT OK, json.error field', async () => {
    fetchMock.mockResolvedValueOnce(
      mockResponse({
        ok: false,
        status: 451,
        json: async () => ({ error: 'The resource has been blocked by the government :)' }),
      }),
    );
    const { result } = renderHook(() => useFetch('/api/character/'));
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current).toEqual({
      data: null,
      isLoading: false,
      error: 'The resource has been blocked by the government :)',
      status: 451,
    });
  });

  it.each([
    [404, 'Not found (404)'],
    [400, 'Client error (400)'],
    [500, 'Server error (500)'],
    [503, 'Server error (503)'],
  ])('fetch with status %i without json.error to "%s"', async (status, expectedError) => {
    fetchMock.mockResolvedValueOnce(
      mockResponse({
        ok: false,
        status,
        json: async () => ({ message: 'ignored' }),
      }),
    );

    const { result } = renderHook(() => useFetch('/api/character'));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current).toEqual({
      data: null,
      isLoading: false,
      error: expectedError,
      status,
    });
  });

  it('handles wrong JSON on 200 OK by setting error to "Wrong format"', async () => {
    fetchMock.mockResolvedValueOnce(
      mockResponse({
        ok: true,
        status: 200,
        json: async () => {
          throw new SyntaxError('Corrupted JSON');
        },
      }),
    );

    const { result } = renderHook(() => useFetch('/api/malformed'));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current).toEqual({
      data: null,
      isLoading: false,
      error: 'Wrong format',
      status: 200,
    });
  });

  it('handles wrong JSON on HTTP error by falling back to status message', async () => {
    fetchMock.mockResolvedValueOnce(
      mockResponse({
        ok: false,
        status: 502,
        json: async () => {
          throw new SyntaxError('Bad Gateway');
        },
      }),
    );

    const { result } = renderHook(() => useFetch('/api/gateway'));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current).toEqual({
      data: null,
      isLoading: false,
      error: 'Server error (502)',
      status: 502,
    });
  });

  it('handles network Error rejections with status null', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));

    const { result } = renderHook(() => useFetch('/api/offline'));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current).toEqual({
      data: null,
      isLoading: false,
      error: 'Failed to fetch',
      status: null,
    });
  });
});
