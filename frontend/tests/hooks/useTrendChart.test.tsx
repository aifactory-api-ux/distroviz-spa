import React from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

global.fetch = jest.fn();

describe('hooks/useTrendChart.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches trend data from /api/trends and returns data', async () => {
    const mockResponse = {
      data: [{ month: '2024-01', units: 100 }],
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { useTrendChart } = await import('../../src/hooks/useTrendChart');
    const { result } = renderHook(() => useTrendChart({}));

    await waitFor(() => {
      expect(result.current.trendData).toEqual(mockResponse.data);
    });
  });

  it('returns loading true while fetching', async () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));

    const { useTrendChart } = await import('../../src/hooks/useTrendChart');
    const { result } = renderHook(() => useTrendChart({}));

    expect(result.current.loading).toBe(true);
  });

  it('returns error when API returns 4xx/5xx', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: () => Promise.resolve({ detail: 'Not Found' }),
    });

    const { useTrendChart } = await import('../../src/hooks/useTrendChart');
    const { result } = renderHook(() => useTrendChart({}));

    await waitFor(() => {
      expect(result.current.error).toBe('Not Found');
    });
  });

  it('returns empty array if API returns no data', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ data: [] }),
    });

    const { useTrendChart } = await import('../../src/hooks/useTrendChart');
    const { result } = renderHook(() => useTrendChart({}));

    await waitFor(() => {
      expect(result.current.trendData).toEqual([]);
    });
  });
});