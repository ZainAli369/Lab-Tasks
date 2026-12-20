export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  /** Three hex colours used to draw the jacket art on the frontend */
  colors: [string, string, string];
  stock: number;
}
