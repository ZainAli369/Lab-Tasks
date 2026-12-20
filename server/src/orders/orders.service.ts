import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CartService } from '../cart/cart.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private nextId = 1001;

  constructor(private readonly cart: CartService) {}

  findAll(): Order[] {
    return this.orders;
  }

  findOne(id: number): Order {
    const order = this.orders.find((o) => o.id === id);
    if (!order) throw new NotFoundException(`Order ${id} not found`);
    return order;
  }

  /** Turns the current cart into an order, then empties the cart */
  checkout(dto: CreateOrderDto): Order {
    const { items, subtotal } = this.cart.getCart();
    if (items.length === 0) throw new BadRequestException('Your cart is empty');

    const order: Order = {
      id: this.nextId++,
      ...dto,
      items,
      total: subtotal,
      status: 'placed',
      createdAt: new Date().toISOString(),
    };
    this.orders.push(order);
    this.cart.clear();
    return order;
  }
}
