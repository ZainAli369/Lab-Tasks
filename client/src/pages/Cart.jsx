import CartItemRow from '../components/cart/CartItemRow';
import CheckoutForm from '../components/cart/CheckoutForm';
import Button from '../components/ui/Button';
import Panel from '../components/ui/Panel';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart } = useCart();

  if (cart.items.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-5 pt-20 text-center">
        <Panel className="p-10">
          <h1 className="text-3xl font-bold">Your cart is empty</h1>
          <p className="mt-3 text-[#9a97b0]">Find something warm to put in it.</p>
          <Button to="/" className="mt-8">
            Start shopping
          </Button>
        </Panel>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-5 pt-14">
      <h1 className="mb-8 text-3xl font-bold">Your cart</h1>
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <Panel className="px-6 py-2">
          <ul>
            {cart.items.map((item) => (
              <CartItemRow key={item.productId} item={item} />
            ))}
          </ul>
        </Panel>
        <CheckoutForm />
      </div>
    </main>
  );
}
