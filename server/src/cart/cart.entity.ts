export interface CartItem {
  productId: number;
  name: string;
  price: number;
  colors: [string, string, string];
  quantity: number;
  lineTotal: number;
}

export interface Cart {
  items: CartItem[];
  count: number;
  subtotal: number;
}
