import { renderHook, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { describe, it, expect, jest, beforeEach } from '@jest/globals';

global.fetch = jest.fn();

describe('hooks/useOrders.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('fetches orders list with filters and pagination', async () => {
    const mockResponse = {
      orders: [{ id: 1, plant: 'Plant A', destination_center: 'Center 1', quantity: 100, status: 'pending', dispatch_date: '2024-06-01', created_at: '2024-06-01T12:00:00Z', updated_at: '2024-06-01T12:00:00Z' }],
      total: 1,
      page: 1,
      page_size: 25,
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    });

    const { useOrders } = await import('../../src/hooks/useOrders');
    const { result } = renderHook(() => useOrders());

    await waitFor(() => {
      expect(result.current.orders).toEqual(mockResponse.orders);
      expect(result.current.total).toBe(1);
    });
  });

  it('creates new order and updates orders list', async () => {
    const createResponse = {
      id: 2,
      plant: 'Plant B',
      destination_center: 'Center 2',
      quantity: 200,
      status: 'pending',
      dispatch_date: '2024-06-02',
      created_at: '2024-06-02T12:00:00Z',
      updated_at: '2024-06-02T12:00:00Z',
    };
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ orders: [], total: 0, page: 1, page_size: 25 }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 201,
        json: () => Promise.resolve(createResponse),
      });

    const { useOrders } = await import('../../src/hooks/useOrders');
    const { result } = renderHook(() => useOrders());

    await waitFor(() => {
      expect(result.current.orders).toEqual([]);
    });

    act(() => {
      result.current.createOrder({
        plant: 'Plant B',
        destination_center: 'Center 2',
        quantity: 200,
        status: 'pending',
        dispatch_date: '2024-06-02',
      });
    });

    await waitFor(() => {
      expect(result.current.orders.length).toBeGreaterThan(0);
    });
  });

  it('handles API error and exposes error state', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: () => Promise.resolve({ detail: 'Internal Server Error' }),
    });

    const { useOrders } = await import('../../src/hooks/useOrders');
    const { result } = renderHook(() => useOrders());

    await waitFor(() => {
      expect(result.current.error).toBe('Internal Server Error');
    });
  });

  it('sets loading state while fetching orders', async () => {
    (global.fetch as jest.Mock).mockImplementation(() => new Promise(() => {}));

    const { useOrders } = await import('../../src/hooks/useOrders');
    const { result } = renderHook(() => useOrders());

    expect(result.current.loading).toBe(true);
  });

  it('handles empty orders response', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ orders: [], total: 0, page: 1, page_size: 25 }),
    });

    const { useOrders } = await import('../../src/hooks/useOrders');
    const { result } = renderHook(() => useOrders());

    await waitFor(() => {
      expect(result.current.orders).toEqual([]);
      expect(result.current.total).toBe(0);
    });
  });
});

import { act } from '@jest/globals';