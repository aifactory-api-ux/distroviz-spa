import React from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

global.fetch = jest.fn();

describe('hooks/usePlantChart.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches plant volume data from /api/plant-volumes and returns data', async () => {
    const mockResponse = {
      data: [{ plant: 'Plant A', units: 300 }],
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { usePlantChart } = await import('../../src/hooks/usePlantChart');
    const { result } = renderHook(() => usePlantChart('month', {}));

    await waitFor(() => {
      expect(result.current.plantVolumes).toEqual(mockResponse.data);
    });
  });

  it('returns loading true while fetching', async () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));

    const { usePlantChart } = await import('../../src/hooks/usePlantChart');
    const { result } = renderHook(() => usePlantChart('month', {}));

    expect(result.current.loading).toBe(true);
  });

  it('returns error when API returns 4xx/5xx', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 503,
      json: () => Promise.resolve({ detail: 'Service Unavailable' }),
    });

    const { usePlantChart } = await import('../../src/hooks/usePlantChart');
    const { result } = renderHook(() => usePlantChart('month', {}));

    await waitFor(() => {
      expect(result.current.error).toBe('Service Unavailable');
    });
  });

  it('returns empty array if API returns no data', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ data: [] }),
    });

    const { usePlantChart } = await import('../../src/hooks/usePlantChart');
    const { result } = renderHook(() => usePlantChart('month', {}));

    await waitFor(() => {
      expect(result.current.plantVolumes).toEqual([]);
    });
  });
});