import { Request, Response, NextFunction } from 'express';
import { format } from 'date-fns';

export const logger = (req: Request, res: Response, next: NextFunction): void => {
  const timestamp = format(new Date(), 'yyyy-MM-dd HH:mm:ss');
  const method = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.connection.remoteAddress;

  console.log(`[${timestamp}] ${method} ${url} - ${ip}`);

  // Log response time
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${timestamp}] ${method} ${url} - ${res.statusCode} - ${duration}ms`);
  });

  next();
};