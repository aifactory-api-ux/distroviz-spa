import Redis from 'ioredis';

const redisUrl = `redis://${process.env.REDIS_HOST || 'localhost'}:${process.env.REDIS_PORT || '6379'}`;

export const redisClient = new Redis(redisUrl, {
  lazyConnect: true,
  enableOfflineQueue: false,
  maxRetriesPerRequest: 1,
  retryStrategy: () => null,
});

redisClient.on('error', (err) => {
  // Non-fatal: app works without Redis cache
  console.warn('Redis unavailable:', err.message);
});

export async function connectRedis(): Promise<void> {
  try {
    await redisClient.connect();
    console.log('Connected to Redis');
  } catch (err) {
    console.warn('Redis connection failed — running without cache');
  }
}
