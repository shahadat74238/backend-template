import { User, IUser } from './model';
import { BaseRepositoryImpl } from '../../core/repository';

export class UserRepository extends BaseRepositoryImpl<IUser> {
  constructor() {
    super(User);
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return await this.model.findOne({ email }).exec();
  }

  async findByName(name: string): Promise<IUser[]> {
    return await this.model.find({ name: { $regex: name, $options: 'i' } }).exec();
  }
}