import { CartItem } from '../cart/cart.entity';

export interface Order {
  id: number;
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  total: number;
  status: 'placed' | 'shipped' | 'delivered';
  createdAt: string;
}
