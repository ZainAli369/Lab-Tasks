import { useEffect, useState } from 'react';
import { getCategories } from '../../api/products';

/** Pill buttons for each category coming from the API */
export default function CategoryFilter({ active, onChange }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  const pill = (isActive) =>
    `pill px-4 py-1.5 text-sm transition-colors ${isActive ? 'border-[#a855f7] text-white' : 'text-[#9a97b0] hover:text-white'}`;

  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" className={pill(!active)} onClick={() => onChange(null)}>
        All
      </button>
      {categories.map((c) => (
        <button key={c.id} type="button" className={pill(active === c.name)} onClick={() => onChange(c.name)}>
          {c.name}
        </button>
      ))}
    </div>
  );
}
