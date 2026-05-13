import dotenv from 'dotenv';
dotenv.config();

import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { app } from './app';
import { connectDatabase } from './db';
import { connectRedis } from './db/redis';
import { startWebSocketServer } from './ws/websocketServer';

const PORT = parseInt(process.env.PORT || '23001', 10);

async function start() {
  try {
    await connectDatabase();
    console.log('Connected to PostgreSQL + schema ready');

    await connectRedis();

    const httpServer = createServer(app);

    const wss = new WebSocketServer({ server: httpServer, path: '/ws/orders' });
    startWebSocketServer(wss);

    httpServer.listen(PORT, () => {
      console.log(`API server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

start();
