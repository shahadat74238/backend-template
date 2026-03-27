import { Document, Model, UpdateQuery, QueryOptions } from 'mongoose';

// Define FilterQuery type locally to avoid import issues
type FilterQuery<T> = any;

export interface BaseRepository<T extends Document> {
  create(data: Partial<T>): Promise<T>;
  findById(id: string): Promise<T | null>;
  findOne(query: FilterQuery<T>): Promise<T | null>;
  find(query: FilterQuery<T>, options?: QueryOptions): Promise<T[]>;
  update(id: string, data: UpdateQuery<T>): Promise<T | null>;
  delete(id: string): Promise<boolean>;
  count(query?: FilterQuery<T>): Promise<number>;
}

export abstract class BaseRepositoryImpl<
  T extends Document,
> implements BaseRepository<T> {
  constructor(protected model: Model<T>) {}

  async create(data: Partial<T>): Promise<T> {
    const entity = new this.model(data);
    return await entity.save();
  }

  async findById(id: string): Promise<T | null> {
    return await this.model.findById(id).exec();
  }

  async findOne(query: FilterQuery<T>): Promise<T | null> {
    return await this.model.findOne(query).exec();
  }

  async find(query: FilterQuery<T>, options?: QueryOptions): Promise<T[]> {
    return await this.model.find(query, null, options).exec();
  }

  async update(id: string, data: UpdateQuery<T>): Promise<T | null> {
    return await this.model
      .findByIdAndUpdate(id, data, { returnDocument: 'after' })
      .exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return !!result;
  }

  async count(query: FilterQuery<T> = {}): Promise<number> {
    return await this.model.countDocuments(query).exec();
  }
}
