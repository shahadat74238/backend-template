import { Request, Response, NextFunction } from 'express';

export interface BaseController<T> {
  create(req: Request, res: Response, next: NextFunction): Promise<void>;
  findById(req: Request, res: Response, next: NextFunction): Promise<void>;
  find(req: Request, res: Response, next: NextFunction): Promise<void>;
  update(req: Request, res: Response, next: NextFunction): Promise<void>;
  delete(req: Request, res: Response, next: NextFunction): Promise<void>;
}

export abstract class BaseControllerImpl<T> implements BaseController<T> {
  abstract create(req: Request, res: Response, next: NextFunction): Promise<void>;
  abstract findById(req: Request, res: Response, next: NextFunction): Promise<void>;
  abstract find(req: Request, res: Response, next: NextFunction): Promise<void>;
  abstract update(req: Request, res: Response, next: NextFunction): Promise<void>;
  abstract delete(req: Request, res: Response, next: NextFunction): Promise<void>;

  protected sendSuccess(res: Response, data: any, message: string = 'Success', statusCode: number = 200): void {
    res.status(statusCode).json({
      success: true,
      message,
      data
    });
  }

  protected sendError(res: Response, error: any, message: string = 'Internal Server Error', statusCode: number = 500): void {
    res.status(statusCode).json({
      success: false,
      message,
      error: error.message || error
    });
  }
}