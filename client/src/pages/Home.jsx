import { useSearchParams } from 'react-router-dom';
import Hero from '../components/home/Hero';
import CategoryFilter from '../components/products/CategoryFilter';
import ProductGrid from '../components/products/ProductGrid';
import Alert from '../components/ui/Alert';
import Loader from '../components/ui/Loader';
import useProducts from '../hooks/useProducts';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category');
  const { products, loading, error } = useProducts(category);

  const changeCategory = (name) => setSearchParams(name ? { category: name } : {});

  return (
    <main className="mx-auto max-w-7xl px-5 pt-14">
      <Hero />

      <section id="collections" className="mt-16">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold">{category ?? 'Featured Outerwear'}</h2>
          <CategoryFilter active={category} onChange={changeCategory} />
        </div>

        {loading && <Loader text="Loading products…" />}
        {error && <Alert>Couldn&apos;t load products — is the API running? ({error})</Alert>}
        {!loading && !error && <ProductGrid products={products} />}
      </section>
    </main>
  );
}
