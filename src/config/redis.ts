import { createClient } from 'redis';
import { config } from './config';

type RedisClient = ReturnType<typeof createClient>;

let client: RedisClient | null = null;
let isConnecting = false;

const createRedisClient = (): RedisClient => {
  const host = config.redis.host || 'localhost';
  const url = `redis://${host}:${config.redis.port}`;

  const redisClient = createClient({
    url,
    socket: {
      reconnectStrategy: retries => {
        if (retries > 10) {
          console.error('❌ Redis: Max retries reached.');
          return new Error('Redis reconnect retries exhausted.');
        }
        return Math.min(1000 * 2 ** retries, 30000);
      },
      connectTimeout: config.redis.connectTimeoutMs,
      keepAlive: true, // Enable TCP keep-alive
    },
    password: config.redis.password,
    database: config.redis.db,
  });

  // Event Listeners
  redisClient.on('connect', () => console.log('⏳ Redis: Connecting...'));
  redisClient.on('ready', () => console.log('✅ Redis: Ready and connected'));
  redisClient.on('reconnecting', () =>
    console.warn('⚠️ Redis: Reconnecting...')
  );
  redisClient.on('error', err => {
    console.error(
      '❌ Redis Client Error:',
      err instanceof Error ? err.message : err
    );
  });
  redisClient.on('end', () => console.warn('🔌 Redis: Connection closed'));

  return redisClient;
};

export const getRedisClient = (): RedisClient => {
  if (!client) {
    client = createRedisClient();
  }
  return client;
};

export const connectRedis = async (): Promise<void> => {
  const redisClient = getRedisClient();

  // node-redis v4 uses .isOpen to check connection state
  if (redisClient.isOpen || isConnecting) {
    return;
  }

  isConnecting = true;
  try {
    await redisClient.connect();
  } catch (err) {
    console.error('❌ Failed to connect to Redis:', err);
  } finally {
    isConnecting = false;
  }
};

export const disconnectRedis = async (): Promise<void> => {
  if (!client) return;
  if (client.isOpen) {
    await client.quit();
  }
  client = null;
};

/**
 * Executes a Redis command with a timeout and abort signal support
 */
export const runRedisCommand = async <T>(
  operation: Promise<T>,
  options?: { signal?: AbortSignal; timeoutMs?: number }
): Promise<T> => {
  const timeoutMs = options?.timeoutMs ?? config.redis.commandTimeoutMs;
  let timeoutHandle: NodeJS.Timeout | undefined;

  const timeoutPromise = new Promise<T>((_, reject) => {
    timeoutHandle = setTimeout(() => {
      reject(new Error(`Redis command timed out after ${timeoutMs}ms.`));
    }, timeoutMs);
  });

  const signalPromise = new Promise<T>((_, reject) => {
    const signal = options?.signal;
    if (!signal) return;

    if (signal.aborted) {
      const err = new Error('Redis command aborted.');
      err.name = 'AbortError';
      return reject(err);
    }

    signal.addEventListener(
      'abort',
      () => {
        const err = new Error('Redis command aborted.');
        err.name = 'AbortError';
        reject(err);
      },
      { once: true }
    );
  });

  try {
    // Race the actual operation against the timeout and the abort signal
    const promises = [operation, timeoutPromise];
    if (options?.signal) promises.push(signalPromise);

    return await Promise.race(promises);
  } finally {
    if (timeoutHandle) {
      clearTimeout(timeoutHandle);
    }
  }
};
