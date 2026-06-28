import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product, ProductStatus } from './product.entity';
import { CreateProductDto, UpdateProductDto } from '../../common/dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productsRepository.create({
      ...createProductDto,
      sku: createProductDto.sku || `SKU-${Date.now()}`,
      images: [],
    });
    return this.productsRepository.save(product);
  }

  async findAll(page = 1, limit = 20, filters?: Record<string, unknown>): Promise<{ data: Product[]; total: number }> {
    const queryBuilder = this.productsRepository.createQueryBuilder('product')
      .where('product.status = :status', { status: ProductStatus.ACTIVE });

    if (filters?.categoryIds) {
      queryBuilder.andWhere('product.categoryIds && :categoryIds', { categoryIds: filters.categoryIds });
    }

    if (filters?.minPrice) {
      queryBuilder.andWhere('product.price >= :minPrice', { minPrice: filters.minPrice });
    }

    if (filters?.maxPrice) {
      queryBuilder.andWhere('product.price <= :maxPrice', { maxPrice: filters.maxPrice });
    }

    const [data, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { data, total };
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } });
    
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    
    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);
    Object.assign(product, updateProductDto);
    return this.productsRepository.save(product);
  }

  async remove(id: string): Promise<void> {
    const product = await this.findOne(id);
    await this.productsRepository.remove(product);
  }

  async search(query: string, page = 1, limit = 20): Promise<{ data: Product[]; total: number }> {
    const [data, total] = await this.productsRepository
      .createQueryBuilder('product')
      .where('product.status = :status', { status: ProductStatus.ACTIVE })
      .andWhere('(product.name ILIKE :query OR product.description ILIKE :query OR product.nameBn ILIKE :query)', { query: `%${query}%` })
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { data, total };
  }
}
