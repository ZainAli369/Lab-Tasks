import { useEffect, useState } from 'react';
import { getProducts } from '../api/products';

/** Loads products from the API, optionally filtered by category */
export default function useProducts(category) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError('');

    getProducts(category)
      .then((data) => !ignore && setProducts(data))
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [category]);

  return { products, loading, error };
}
