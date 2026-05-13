import React from 'react';
import { renderHook, act, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

global.fetch = jest.fn();

describe('hooks/usePlants.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches plant list from /api/plants and returns data', async () => {
    const mockResponse = {
      plants: [{ id: 1, name: 'Plant A' }],
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { usePlants } = await import('../../src/hooks/usePlants');
    const { result } = renderHook(() => usePlants());

    await waitFor(() => {
      expect(result.current.plants).toEqual(mockResponse.plants);
    });
  });

  it('returns loading true while fetching', async () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));

    const { usePlants } = await import('../../src/hooks/usePlants');
    const { result } = renderHook(() => usePlants());

    expect(result.current.loading).toBe(true);
  });

  it('returns error when API returns 4xx/5xx', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: () => Promise.resolve({ detail: 'Internal Server Error' }),
    });

    const { usePlants } = await import('../../src/hooks/usePlants');
    const { result } = renderHook(() => usePlants());

    await waitFor(() => {
      expect(result.current.error).toBe('Internal Server Error');
    });
  });

  it('returns empty array if API returns no plants', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ plants: [] }),
    });

    const { usePlants } = await import('../../src/hooks/usePlants');
    const { result } = renderHook(() => usePlants());

    await waitFor(() => {
      expect(result.current.plants).toEqual([]);
    });
  });
});