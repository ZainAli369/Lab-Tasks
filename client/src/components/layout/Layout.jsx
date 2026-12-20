import { Outlet } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Alert from '../ui/Alert';
import Footer from './Footer';
import Navbar from './Navbar';

export default function Layout() {
  const { error, clearError } = useCart();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      {error && (
        <div className="mx-auto mt-4 w-full max-w-7xl px-5">
          <Alert onClose={clearError}>{error}</Alert>
        </div>
      )}
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
