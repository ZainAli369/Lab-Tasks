import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getOrder } from '../api/orders';
import Alert from '../components/ui/Alert';
import Button from '../components/ui/Button';
import Loader from '../components/ui/Loader';
import Panel from '../components/ui/Panel';

export default function OrderConfirmed() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getOrder(id).then(setOrder).catch((err) => setError(err.message));
  }, [id]);

  return (
    <main className="mx-auto max-w-lg px-5 pt-20 text-center">
      <Panel className="p-10">
        {error && <Alert>{error}</Alert>}
        {!order && !error && <Loader text="Loading your order…" />}

        {order && (
          <>
            <p className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#a855f7] text-2xl">✓</p>
            <h1 className="mt-6 text-3xl font-bold">Order #{order.id} placed</h1>
            <p className="mt-3 text-[#9a97b0]">
              We&apos;ll email {order.email} a receipt and tracking link once it ships.
            </p>

            <ul className="mt-6 space-y-2 border-y border-[#1c1a2b] py-4 text-left text-sm">
              {order.items.map((item) => (
                <li key={item.productId} className="flex justify-between">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>${item.lineTotal}</span>
                </li>
              ))}
              <li className="flex justify-between pt-2 font-bold">
                <span>Total</span>
                <span>${order.total}</span>
              </li>
            </ul>
          </>
        )}

        <Button to="/" className="mt-8">
          Continue shopping
        </Button>
      </Panel>
    </main>
  );
}
