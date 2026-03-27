import { BaseService } from '../../core/service';
import { UserRepository } from './repository';
import { User, IUser } from './model';
import { getRedisClient } from '../../config/redis';
import { CreateUserInput, UpdateUserInput } from './validation';

export class UserService implements BaseService<IUser> {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async create(data: CreateUserInput): Promise<IUser> {
    const existingUser = await this.userRepository.findByEmail(data.email!);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const user = await this.userRepository.create(data);

    // Cache the user in Redis
    const redisClient = getRedisClient();
    await redisClient.set(`user:${user._id}`, JSON.stringify(user), {
      EX: 3600,
    }); // 1 hour TTL

    return user;
  }

  async findById(id: string): Promise<IUser | null> {
    // Try to get from cache first
    const redisClient = getRedisClient();
    const cachedUser = await redisClient.get(`user:${id}`);
    if (cachedUser) {
      return JSON.parse(cachedUser) as IUser;
    }

    const user = await this.userRepository.findById(id);
    if (user) {
      // Cache the user
      await redisClient.set(`user:${user._id}`, JSON.stringify(user), {
        EX: 3600,
      });
    }
    return user;
  }

  async find(query?: any): Promise<IUser[]> {
    if (query && query.name) {
      return await this.userRepository.findByName(query.name);
    }
    return await this.userRepository.find(query || {});
  }

  async update(id: string, data: UpdateUserInput): Promise<IUser | null> {
    const user = await this.userRepository.update(id, data);
    if (user) {
      // Update cache
      const redisClient = getRedisClient();
      await redisClient.set(`user:${user._id}`, JSON.stringify(user), {
        EX: 3600,
      });
    }
    return user;
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.userRepository.delete(id);
    if (result) {
      // Remove from cache
      const redisClient = getRedisClient();
      await redisClient.del(`user:${id}`);
    }
    return result;
  }
}
