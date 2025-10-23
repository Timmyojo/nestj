import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto, UpdateProductDto } from './products.types';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class ProductsService {
  constructor(private readonly databaseService: DatabaseService) {}

  async create(data: CreateProductDto) {
    const {tags, description, ...productData} = data;

    const tagsToCreate = tags?.length
    ? {
        connectOrCreate: tags.map(tag => ({
          where: { content: tag },
          create: { content: tag },
        })),
      }
    : undefined;

    const descriptionToCreate = description ? {create: { content: description.content }} : undefined;

    return this.databaseService.product.create({
      data: {
        ...productData,
        description: descriptionToCreate,
        tags: tagsToCreate,
      },
      include: {
        review: true,
        tags: true,
        description: true
      }
    });
  }

  async findAll() {
    return this.databaseService.product.findMany({
      include: {
        description: true,
        tags: true,
        review: true
      }
    });
  }

  async findOne(id: number) {
    return this.databaseService.product.findUnique({
      where: {
        id,
      },
      include: {
        description: true,
        tags: true,
        review: true
      }
    });
  }

  async update(id: number, data: UpdateProductDto) {
    const existing = await this.databaseService.product.findFirst({
      where: { id, }
    });

    if (!existing) throw new NotFoundException('Product not found');

    return this.databaseService.product.update({
      where: {
        id,
      },
      data: {
        name: data.name,
        price: data.price,
        sale: data.sale,
        availability: data.availability,
        description: {
        upsert: {
          create: { content: data?.description?.content! },
          update: { content: data?.description?.content },
        },
        },
        tags: {
          connectOrCreate: data?.tags?.map(tag => ({
            where: { content: tag },
            create: { content: tag },
          })),
        },
    },
      include: {
        description: true,
        tags: true
      }
    });
  }

  async remove(id: number) {
    return this.databaseService.product.delete({
      where: {
        id
      }
    });
  }
}
