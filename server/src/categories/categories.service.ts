import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

const toSlug = (name: string) => name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');

@Injectable()
export class CategoriesService {
  private categories: Category[] = [
    { id: 1, name: 'Puffers', slug: 'puffers' },
    { id: 2, name: 'Shells', slug: 'shells' },
  ];
  private nextId = 3;

  findAll(): Category[] {
    return this.categories;
  }

  findOne(id: number): Category {
    const category = this.categories.find((c) => c.id === id);
    if (!category) throw new NotFoundException(`Category ${id} not found`);
    return category;
  }

  create(dto: CreateCategoryDto): Category {
    const slug = toSlug(dto.name);
    if (this.categories.some((c) => c.slug === slug)) {
      throw new ConflictException(`Category "${dto.name}" already exists`);
    }
    const category = { id: this.nextId++, name: dto.name.trim(), slug };
    this.categories.push(category);
    return category;
  }

  remove(id: number): Category {
    const category = this.findOne(id);
    this.categories = this.categories.filter((c) => c.id !== id);
    return category;
  }
}
