import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../../api/orders';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import useForm from '../../hooks/useForm';
import FormField from '../forms/FormField';
import Alert from '../ui/Alert';
import Button from '../ui/Button';
import Panel from '../ui/Panel';

export default function CheckoutForm() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, resetLocal } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { values, handleChange } = useForm({
    customerName: user ? `${user.firstName} ${user.lastName}` : '',
    email: user?.email ?? '',
    address: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const order = await placeOrder(values);
      resetLocal(); // the API empties the cart after checkout
      navigate(`/order-confirmed/${order.id}`);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <Panel as="aside" className="h-fit p-6">
      <h2 className="text-xl font-bold">Checkout</h2>
      <div className="mt-4 flex justify-between border-b border-[#1c1a2b] pb-4 text-sm">
        <span className="text-[#9a97b0]">Subtotal ({cart.count} items)</span>
        <span className="text-lg font-bold">${cart.subtotal}</span>
      </div>
      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <Alert>{error}</Alert>
        <FormField label="Full name" name="customerName" required value={values.customerName} onChange={handleChange} autoComplete="name" />
        <FormField label="Email" name="email" type="email" required value={values.email} onChange={handleChange} autoComplete="email" />
        <FormField label="Delivery address" name="address" required minLength={5} value={values.address} onChange={handleChange} autoComplete="street-address" />
        <Button type="submit" loading={submitting} className="w-full">
          Place order
        </Button>
      </form>
    </Panel>
  );
}
