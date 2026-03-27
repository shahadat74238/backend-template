import express, {
  type Application,
  type Request,
  type Response,
} from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { connectDB, getDBStatus } from './config/database';
import { connectRedis } from './config/redis';
import { errorHandler, notFound } from './middleware/errorHandler';
import { logger } from './middleware/logger';
import userRoutes from './modules/user/routes';
import { healthCheckHtml } from './html/health-check-html';
import { rootApiHtml } from './html/root-api-html';
import { config } from './config/config';

const app: Application = express();

// Connect to database
connectDB();

// Connect to Redis
connectRedis();

// Middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
});

app.use('/api', limiter);
app.use(logger);

// Routes
app.use('/api/users', userRoutes);

// Health check route - renders HTML template
app.get('/health', (req: Request, res: Response) => {
  const db = getDBStatus();
  const isConnected = db.isConnected;

  const healthData = {
    status: isConnected ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
    services: {
      database: db.stateLabel || 'disconnected',
      server: 'running',
    },
    metrics: {
      memory: {
        rss: Math.round(process.memoryUsage().rss / 1024 / 1024) + 'MB',
        heapUsed:
          Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + 'MB',
      },
      port: Number(config.port),
    },
    isConnected: isConnected,
  };

  res.setHeader('Content-Type', 'text/html');
  res.send(healthCheckHtml(healthData));
});

// main route:
app.get('/', (req: Request, res: Response) => {
  console.log('working..............');
  res.setHeader('Content-Type', 'text/html');
  res.send(rootApiHtml());
});

// Error handling
app.use(notFound);
app.use(errorHandler);

export default app;
