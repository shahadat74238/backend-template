import { Request, Response, NextFunction } from 'express';
import { BaseControllerImpl } from '../../core/controller';
import { UserService } from './service';
import { IUser } from './model';

export class UserController extends BaseControllerImpl<IUser> {
  private userService: UserService;

  constructor() {
    super();
    this.userService = new UserService();
  }

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const userData = req.body;
      const user = await this.userService.create(userData);
      this.sendSuccess(res, user, 'User created successfully', 201);
    } catch (error) {
      this.sendError(res, error, 'Failed to create user', 400);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const user = await this.userService.findById(id as string);
      if (!user) {
        this.sendError(res, null, 'User not found', 404);
        return;
      }
      this.sendSuccess(res, user, 'User retrieved successfully');
    } catch (error) {
      this.sendError(res, error, 'Failed to retrieve user', 500);
    }
  }

  async find(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = req.query;
      const users = await this.userService.find(query as any);
      this.sendSuccess(res, users, 'Users retrieved successfully');
    } catch (error) {
      this.sendError(res, error, 'Failed to retrieve users', 500);
    }
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const userData = req.body;
      const user = await this.userService.update(id as string, userData);
      if (!user) {
        this.sendError(res, null, 'User not found', 404);
        return;
      }
      this.sendSuccess(res, user, 'User updated successfully');
    } catch (error) {
      this.sendError(res, error, 'Failed to update user', 400);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const result = await this.userService.delete(id as string);
      if (!result) {
        this.sendError(res, null, 'User not found', 404);
        return;
      }
      this.sendSuccess(res, null, 'User deleted successfully', 204);
    } catch (error) {
      this.sendError(res, error, 'Failed to delete user', 500);
    }
  }
}