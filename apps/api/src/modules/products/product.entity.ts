import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinTable } from 'typeorm';

export enum ProductStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  ARCHIVED = 'archived',
  OUT_OF_STOCK = 'out_of_stock',
}

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  nameBn?: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ type: 'text', nullable: true })
  descriptionBn?: string;

  @Column({ unique: true })
  sku: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  compareAtPrice?: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  costPrice?: number;

  @Column({ default: 0 })
  quantity: number;

  @Column({ nullable: true })
  lowStockThreshold?: number;

  @Column('simple-array', { nullable: true })
  categoryIds?: string[];

  @Column({ nullable: true })
  brandId?: string;

  @Column('jsonb', { default: [] })
  images: Array<{ url: string; alt: string; position: number; isPrimary: boolean }>;

  @Column('jsonb', { nullable: true })
  attributes?: Record<string, string>;

  @Column('simple-array', { nullable: true })
  tags?: string[];

  @Column({ type: 'enum', enum: ProductStatus, default: ProductStatus.DRAFT })
  status: ProductStatus;

  @Column({ default: false })
  featured: boolean;

  @Column({ default: 0 })
  rating: number;

  @Column({ default: 0 })
  reviewCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
