import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  mongoUri:
    process.env.MONGODB_URI || 'mongodb://localhost:27017/setup-backend',

  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  redis: {
    host: process.env.REDIS_HOST,
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
    db: parseInt(process.env.REDIS_DB || '0', 10),
    password: process.env.REDIS_PASSWORD || undefined,
    connectTimeoutMs: parseInt(
      process.env.REDIS_CONNECT_TIMEOUT_MS || '5000',
      10
    ),
    keepAliveMs: parseInt(process.env.REDIS_KEEP_ALIVE_MS || '30000', 10),
    commandTimeoutMs: parseInt(
      process.env.REDIS_COMMAND_TIMEOUT_MS || '2000',
      10
    ),
  },
};
