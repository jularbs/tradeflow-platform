import {
  Repository,
  FindOptionsWhere,
  FindManyOptions,
  FindOneOptions,
  DeepPartial,
  SaveOptions,
  RemoveOptions,
} from 'typeorm';
import { BaseEntity } from '../entities/base.entity';
import { PaginatedResponse, createPaginatedResponse } from '@tradeflow/shared';

export abstract class BaseRepository<T extends BaseEntity> extends Repository<T> {
  async findById(id: string, options?: FindOneOptions<T>): Promise<T | null> {
    return this.findOne({
      where: { id } as FindOptionsWhere<T>,
      ...options,
    });
  }

  async findByIdOrFail(id: string, options?: FindOneOptions<T>): Promise<T> {
    const entity = await this.findById(id, options);
    if (!entity) {
      throw new Error(`Entity with id ${id} not found`);
    }
    return entity;
  }

  async findPaginated(
    page: number,
    limit: number,
    options?: FindManyOptions<T>,
  ): Promise<PaginatedResponse<T>> {
    const skip = (page - 1) * limit;

    const [data, total] = await this.findAndCount({
      ...options,
      skip,
      take: limit,
    });

    return createPaginatedResponse(data, total, page, limit);
  }

  async createEntity(
    entityData: DeepPartial<T>,
    userId?: string,
    options?: SaveOptions,
  ): Promise<T> {
    const entity = this.create({
      ...entityData,
      createdBy: userId,
      updatedBy: userId,
    });
    return this.save(entity, options);
  }

  async updateEntity(
    id: string,
    entityData: DeepPartial<T>,
    userId?: string,
    options?: SaveOptions,
  ): Promise<T> {
    const entity = await this.findByIdOrFail(id);
    Object.assign(entity, {
      ...entityData,
      updatedBy: userId,
    });
    return this.save(entity, options);
  }

  async softDeleteEntity(id: string, userId?: string): Promise<void> {
    const entity = await this.findByIdOrFail(id);
    entity.updatedBy = userId;
    entity.deletedAt = new Date();
    await this.save(entity);
  }

  async hardDeleteEntity(id: string, options?: RemoveOptions): Promise<void> {
    const entity = await this.findByIdOrFail(id);
    await this.remove(entity, options);
  }

  async existsById(id: string): Promise<boolean> {
    const count = await this.count({
      where: { id } as FindOptionsWhere<T>,
    });
    return count > 0;
  }
}
