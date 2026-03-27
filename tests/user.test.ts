import { setupTestDB, teardownTestDB, clearDB } from './setup';
import { User } from '../src/modules/user/model';
import { UserService } from '../src/modules/user/service';

describe('User Service', () => {
  let userService: UserService;

  beforeAll(async () => {
    await setupTestDB();
  });

  afterAll(async () => {
    await teardownTestDB();
  });

  beforeEach(async () => {
    await clearDB();
    userService = new UserService();
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25,
      };

      const user = await userService.create(userData);

      expect(user).toBeDefined();
      expect(user.name).toBe(userData.name);
      expect(user.email).toBe(userData.email);
    });

    it('should throw error if user with email already exists', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25,
      };

      await userService.create(userData);

      await expect(userService.create(userData)).rejects.toThrow(
        'User with this email already exists'
      );
    });
  });

  describe('findById', () => {
    it('should find user by id', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25,
      };

      const createdUser = await userService.create(userData);
      const foundUser = await userService.findById(createdUser._id.toString());

      expect(foundUser).toBeDefined();
      expect(foundUser?.name).toBe(userData.name);
      expect(foundUser?.email).toBe(userData.email);
    });

    it('should return null if user not found', async () => {
      const foundUser = await userService.findById('507f1f77bcf86cd799439011');

      expect(foundUser).toBeNull();
    });
  });

  describe('find', () => {
    it('should find users by query', async () => {
      const userData1 = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25,
      };

      const userData2 = {
        name: 'Jane Doe',
        email: 'jane@example.com',
        age: 30,
      };

      await userService.create(userData1);
      await userService.create(userData2);

      const users = await userService.find({ name: 'John Doe' });

      expect(users).toHaveLength(1);
      expect(users[0].name).toBe('John Doe');
    });
  });

  describe('update', () => {
    it('should update user', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25,
      };

      const createdUser = await userService.create(userData);

      const updatedUser = await userService.update(createdUser._id.toString(), {
        name: 'John Smith',
      });

      expect(updatedUser).toBeDefined();
      expect(updatedUser?.name).toBe('John Smith');
    });

    it('should return null if user not found', async () => {
      const updatedUser = await userService.update('507f1f77bcf86cd799439011', {
        name: 'John Smith',
      });

      expect(updatedUser).toBeNull();
    });
  });

  describe('delete', () => {
    it('should delete user', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25,
      };

      const createdUser = await userService.create(userData);
      const result = await userService.delete(createdUser._id.toString());

      expect(result).toBe(true);

      const deletedUser = await userService.findById(
        createdUser._id.toString()
      );
      expect(deletedUser).toBeNull();
    });

    it('should return false if user not found', async () => {
      const result = await userService.delete('507f1f77bcf86cd799439011');

      expect(result).toBe(false);
    });
  });
});
