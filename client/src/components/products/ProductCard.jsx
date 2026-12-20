import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import Button from '../ui/Button';
import Panel from '../ui/Panel';
import JacketArt from './JacketArt';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const soldOut = product.stock === 0;

  const handleAdd = async () => {
    setAdding(true);
    const ok = await addToCart(product.id, 1);
    setAdding(false);
    if (ok) {
      setAdded(true);
      setTimeout(() => setAdded(false), 1200);
    }
  };

  return (
    <Panel className="flex flex-col justify-between p-5">
      <div>
        <JacketArt colors={product.colors} tag={product.category} />
        <div className="mt-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <span className="font-bold text-[#a855f7]">${product.price}</span>
        </div>
      </div>
      <Button onClick={handleAdd} loading={adding} disabled={soldOut} className="mt-5 w-full">
        {soldOut ? 'Sold out' : added ? 'Added ✓' : 'Add to cart'}
      </Button>
    </Panel>
  );
}
