import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './product.entity';

const DEFAULT_COLORS: [string, string, string] = ['#a855f7', '#6d28d9', '#06b6d4'];

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { id: 1, name: 'NYX Nebula Puffer', category: 'Puffers', price: 240, colors: ['#a855f7', '#6d28d9', '#06b6d4'], stock: 12 },
    { id: 2, name: 'NYX Obsidian Shell', category: 'Shells', price: 195, colors: ['#06b6d4', '#1e1b4b', '#a855f7'], stock: 8 },
    { id: 3, name: 'NYX Eclipse Parka', category: 'Puffers', price: 310, colors: ['#e879f9', '#701a75', '#1e1b4b'], stock: 5 },
    { id: 4, name: 'NYX Aurora Shell', category: 'Shells', price: 225, colors: ['#22d3ee', '#0e7490', '#e879f9'], stock: 10 },
  ];
  private nextId = 5;

  findAll(category?: string): Product[] {
    if (!category) return this.products;
    return this.products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  create(dto: CreateProductDto): Product {
    const product: Product = {
      id: this.nextId++,
      name: dto.name,
      category: dto.category,
      price: dto.price,
      colors: dto.colors ?? DEFAULT_COLORS,
      stock: dto.stock ?? 0,
    };
    this.products.push(product);
    return product;
  }

  update(id: number, dto: UpdateProductDto): Product {
    const product = this.findOne(id);
    Object.assign(product, dto);
    return product;
  }

  remove(id: number): Product {
    const product = this.findOne(id);
    this.products = this.products.filter((p) => p.id !== id);
    return product;
  }
}
