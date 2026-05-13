import React from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

global.fetch = jest.fn();

describe('hooks/useKpis.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches KPI metrics from /api/kpis and returns data', async () => {
    const mockResponse = {
      dispatched_units: 1000,
      completed_orders: 50,
      avg_lead_time_days: 2.5,
      fulfillment_rate: 98,
      dispatched_units_delta: 5,
      completed_orders_delta: 2,
      avg_lead_time_delta: -1,
      fulfillment_rate_delta: 1,
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { useKpis } = await import('../../src/hooks/useKpis');
    const { result } = renderHook(() => useKpis({}));

    await waitFor(() => {
      expect(result.current.kpis).toEqual(mockResponse);
    });
  });

  it('returns loading true while fetching', async () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));

    const { useKpis } = await import('../../src/hooks/useKpis');
    const { result } = renderHook(() => useKpis({}));

    expect(result.current.loading).toBe(true);
  });

  it('returns error when API returns 4xx/5xx', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: () => Promise.resolve({ detail: 'Unauthorized' }),
    });

    const { useKpis } = await import('../../src/hooks/useKpis');
    const { result } = renderHook(() => useKpis({}));

    await waitFor(() => {
      expect(result.current.error).toBe('Unauthorized');
    });
  });

  it('handles missing fields in API response', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({}),
    });

    const { useKpis } = await import('../../src/hooks/useKpis');
    const { result } = renderHook(() => useKpis({}));

    await waitFor(() => {
      expect(result.current.error).toBeTruthy();
    });
  });
});