import { WebSocketServer, WebSocket } from 'ws';
import { Order } from '../types';

let wss: WebSocketServer;
const clients: Set<WebSocket> = new Set();

export function startWebSocketServer(server: WebSocketServer) {
  wss = server;

  wss.on('connection', (ws: WebSocket) => {
    clients.add(ws);
    console.log('WebSocket client connected');

    ws.on('close', () => {
      clients.delete(ws);
      console.log('WebSocket client disconnected');
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
      clients.delete(ws);
    });
  });
}

export function broadcastOrderEvent(type: 'order_created' | 'order_updated' | 'order_deleted', order: Order) {
  const message = JSON.stringify({ type, order });

  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}
