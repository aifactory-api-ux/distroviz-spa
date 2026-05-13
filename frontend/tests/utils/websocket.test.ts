import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';

type MockWebSocket = {
  onopen: (() => void) | null;
  onmessage: ((e: { data: string }) => void) | null;
  onclose: (() => void) | null;
  onerror: ((e: unknown) => void) | null;
  close: jest.Mock;
  readyState: number;
  send: jest.Mock;
};

const mockWs: MockWebSocket = {
  onopen: null,
  onmessage: null,
  onclose: null,
  onerror: null,
  close: jest.fn(),
  readyState: 1,
  send: jest.fn(),
};

const MockWebSocketCtor = jest.fn(() => mockWs);
(global as unknown as Record<string, unknown>).WebSocket = MockWebSocketCtor;
Object.defineProperty(global.WebSocket || MockWebSocketCtor, 'OPEN', { value: 1, configurable: true });

describe('utils/websocket.ts', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockWs.onopen = null;
    mockWs.onmessage = null;
    mockWs.onclose = null;
    mockWs.onerror = null;
    mockWs.readyState = 1;
    MockWebSocketCtor.mockReturnValue(mockWs);
  });

  it('connects to ws orders endpoint and fires onopen', async () => {
    const { websocket } = await import('../../src/utils/websocket');
    websocket.connect();
    expect(MockWebSocketCtor).toHaveBeenCalledWith(expect.stringContaining('/ws/orders'));
    if (mockWs.onopen) mockWs.onopen();
    expect(websocket.isConnected()).toBe(true);
  });

  it('subscriber receives order_created event with Order payload', async () => {
    const { websocket } = await import('../../src/utils/websocket');
    websocket.connect();
    const callback = jest.fn();
    websocket.subscribe(callback);
    const event = { type: 'order_created', order: { id: 1, plant: 'A', destination_center: 'C', quantity: 10, status: 'pending', dispatch_date: '2024-01-01', created_at: '2024-01-01T00:00:00Z', updated_at: '2024-01-01T00:00:00Z' } };
    if (mockWs.onmessage) mockWs.onmessage({ data: JSON.stringify(event) });
    expect(callback).toHaveBeenCalledWith(event);
  });

  it('subscriber receives order_updated and order_deleted events', async () => {
    const { websocket } = await import('../../src/utils/websocket');
    websocket.connect();
    const callback = jest.fn();
    websocket.subscribe(callback);
    const order = { id: 2, plant: 'B', destination_center: 'D', quantity: 5, status: 'delivered', dispatch_date: '2024-02-01', created_at: '2024-02-01T00:00:00Z', updated_at: '2024-02-01T00:00:00Z' };
    if (mockWs.onmessage) mockWs.onmessage({ data: JSON.stringify({ type: 'order_updated', order }) });
    if (mockWs.onmessage) mockWs.onmessage({ data: JSON.stringify({ type: 'order_deleted', order }) });
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it('ignores malformed event payload without throwing', async () => {
    const { websocket } = await import('../../src/utils/websocket');
    websocket.connect();
    const callback = jest.fn();
    websocket.subscribe(callback);
    expect(() => {
      if (mockWs.onmessage) mockWs.onmessage({ data: 'not-json' });
    }).not.toThrow();
  });

  it('disconnect closes the WebSocket connection', async () => {
    const { websocket } = await import('../../src/utils/websocket');
    websocket.connect();
    websocket.disconnect();
    expect(mockWs.close).toHaveBeenCalled();
  });
});
