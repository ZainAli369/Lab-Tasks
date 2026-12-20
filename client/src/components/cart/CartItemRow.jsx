import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import JacketArt from '../products/JacketArt';
import QuantityInput from './QuantityInput';

export default function CartItemRow({ item }) {
  const { updateQuantity, removeItem } = useCart();
  const [busy, setBusy] = useState(false);

  const withBusy = (action) => async (...args) => {
    setBusy(true);
    await action(...args);
    setBusy(false);
  };

  return (
    <li className="flex items-center gap-4 border-b border-[#1c1a2b] py-4 last:border-0">
      <JacketArt colors={item.colors} small />
      <div className="flex-1">
        <p className="font-semibold">{item.name}</p>
        <p className="text-sm text-[#9a97b0]">${item.price} each</p>
      </div>
      <QuantityInput
        value={item.quantity}
        disabled={busy}
        onChange={withBusy((qty) => updateQuantity(item.productId, qty))}
      />
      <p className="w-20 text-right font-semibold">${item.lineTotal}</p>
      <button
        type="button"
        onClick={withBusy(() => removeItem(item.productId))}
        disabled={busy}
        className="text-sm text-[#9a97b0] hover:text-red-400"
        aria-label={`Remove ${item.name}`}
      >
        ✕
      </button>
    </li>
  );
}
