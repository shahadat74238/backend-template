import { Request, Response, NextFunction } from 'express';
import { z, ZodError, ZodIssue } from 'zod';
import {
  CreateUserSchema,
  UpdateUserSchema,
  UserIdSchema,
  QueryParamsSchema,
} from '../modules/user/validation';

/**
 * Middleware factory that creates validation middleware for a given Zod schema
 */
export function validateSchema(schema: any) {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      // Validate request body
      if (req.body && Object.keys(req.body).length > 0) {
        req.body = schema.parse(req.body);
      }

      // Validate request params
      if (req.params && Object.keys(req.params).length > 0) {
        const paramsSchema = schema.shape?.params || schema;
        if (paramsSchema && typeof paramsSchema.parse === 'function') {
          req.params = paramsSchema.parse(req.params);
        }
      }

      // Validate request query
      if (req.query && Object.keys(req.query).length > 0) {
        const querySchema = schema.shape?.query || schema;
        if (querySchema && typeof querySchema.parse === 'function') {
          req.query = querySchema.parse(req.query);
        }
      }

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = (error as any).errors.map((err: any) => ({
          field: err.path.join('.'),
          message: err.message,
          code: err.code,
        }));

        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errorMessages,
        });
        return;
      }

      next(error);
    }
  };
}

/**
 * Specific validation middleware for user creation
 */
export function validateCreateUser(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    req.body = CreateUserSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errorMessages = (error as any).errors.map((err: any) => ({
        field: err.path.join('.'),
        message: err.message,
        code: err.code,
      }));

      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errorMessages,
      });
      return;
    }

    next(error);
  }
}

/**
 * Specific validation middleware for user update
 */
export function validateUpdateUser(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    req.body = UpdateUserSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errorMessages = (error as any).errors.map((err: any) => ({
        field: err.path.join('.'),
        message: err.message,
        code: err.code,
      }));

      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errorMessages,
      });
      return;
    }

    next(error);
  }
}

/**
 * Specific validation middleware for user ID parameters
 */
export function validateUserId(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    req.params = UserIdSchema.parse(req.params);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errorMessages = (error as any).errors.map((err: any) => ({
        field: err.path.join('.'),
        message: err.message,
        code: err.code,
      }));

      res.status(400).json({
        success: false,
        message: 'Invalid user ID',
        errors: errorMessages,
      });
      return;
    }

    next(error);
  }
}

/**
 * Specific validation middleware for query parameters
 */
export function validateQueryParams(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    req.query = QueryParamsSchema.parse(req.query) as any;
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const errorMessages = (error as any).errors.map((err: any) => ({
        field: err.path.join('.'),
        message: err.message,
        code: err.code,
      }));

      res.status(400).json({
        success: false,
        message: 'Invalid query parameters',
        errors: errorMessages,
      });
      return;
    }

    next(error);
  }
}
