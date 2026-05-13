import { describe, it, expect, jest, beforeEach } from '@jest/globals';

global.fetch = jest.fn();

describe('utils/api.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('api.get returns parsed JSON response for orders', async () => {
    const mockResponse = {
      orders: [{ id: 1, plant: 'Plant A', destination_center: 'Center 1', quantity: 100, status: 'pending', dispatch_date: '2024-06-01', created_at: '2024-06-01T12:00:00Z', updated_at: '2024-06-01T12:00:00Z' }],
      total: 1, page: 1, page_size: 25,
    };
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockResponse) });
    const { api } = await import('../../src/utils/api');
    const result = await api.get('/api/orders');
    expect(result).toEqual(mockResponse);
  });

  it('api.post sends OrderCreate and returns created Order', async () => {
    const payload = { plant: 'Plant A', destination_center: 'Center 1', quantity: 50, status: 'pending', dispatch_date: '2024-06-01' };
    const createdOrder = { id: 2, ...payload, created_at: '2024-06-01T12:00:00Z', updated_at: '2024-06-01T12:00:00Z' };
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(createdOrder) });
    const { api } = await import('../../src/utils/api');
    const result = await api.post('/api/orders', payload);
    expect(result).toEqual(createdOrder);
    expect((global.fetch as jest.Mock).mock.calls[0][1]).toMatchObject({ method: 'POST' });
  });

  it('api.get throws ApiError with detail on 4xx/5xx', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false, status: 404, json: () => Promise.resolve({ detail: 'Not found' }) });
    const { api, ApiError } = await import('../../src/utils/api');
    await expect(api.get('/api/orders')).rejects.toBeInstanceOf(ApiError);
  });

  it('api.delete resolves without error on success', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, status: 204, json: () => Promise.resolve({}) });
    const { api } = await import('../../src/utils/api');
    await expect(api.delete('/api/orders/1')).resolves.toBeUndefined();
  });

  it('api.get throws generic error on network failure', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));
    const { api } = await import('../../src/utils/api');
    await expect(api.get('/api/orders')).rejects.toThrow('Network error');
  });
});
