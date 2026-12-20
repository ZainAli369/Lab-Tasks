import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ProductsService } from '../products/products.service';
import { Cart } from './cart.entity';

/**
 * One shared in-memory cart (enough for this lab).
 * Stores productId → quantity and builds the full cart from product data.
 */
@Injectable()
export class CartService {
  private lines = new Map<number, number>();

  constructor(private readonly products: ProductsService) {}

  getCart(): Cart {
    const items = [...this.lines.entries()].map(([productId, quantity]) => {
      const p = this.products.findOne(productId);
      return { productId, name: p.name, price: p.price, colors: p.colors, quantity, lineTotal: p.price * quantity };
    });
    return {
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      subtotal: items.reduce((sum, i) => sum + i.lineTotal, 0),
    };
  }

  addItem(productId: number, quantity = 1): Cart {
    const product = this.products.findOne(productId);
    const next = (this.lines.get(productId) ?? 0) + quantity;
    if (next > product.stock) {
      throw new BadRequestException(`Only ${product.stock} of ${product.name} in stock`);
    }
    this.lines.set(productId, next);
    return this.getCart();
  }

  updateItem(productId: number, quantity: number): Cart {
    if (!this.lines.has(productId)) throw new NotFoundException(`Product ${productId} is not in the cart`);
    const product = this.products.findOne(productId);
    if (quantity > product.stock) {
      throw new BadRequestException(`Only ${product.stock} of ${product.name} in stock`);
    }
    this.lines.set(productId, quantity);
    return this.getCart();
  }

  removeItem(productId: number): Cart {
    if (!this.lines.delete(productId)) throw new NotFoundException(`Product ${productId} is not in the cart`);
    return this.getCart();
  }

  clear(): Cart {
    this.lines.clear();
    return this.getCart();
  }
}
