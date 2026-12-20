import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Cart from './pages/Cart';
import Home from './pages/Home';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import OrderConfirmed from './pages/OrderConfirmed';
import Signup from './pages/Signup';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-confirmed/:id" element={<OrderConfirmed />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
