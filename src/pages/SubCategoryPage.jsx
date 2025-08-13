import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import localProducts from '../data/products';

const FIT_CATEGORIES = ['clothes', 'jewellery', 'footwear'];
const FITS = ['traditional', 'western', 'casual'];

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function SubCategoryPage() {
  const { main, sub } = useParams();
  const query = useQuery();
  const nav = useNavigate();
  const [fit, setFit] = useState(query.get('fit') || 'traditional');
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState('');

  useEffect(() => {
    const fromQuery = query.get('fit');
    if (fromQuery && FITS.includes(fromQuery)) setFit(fromQuery);
  }, [query]);

  const showFitTabs = FIT_CATEGORIES.includes(main);

  useEffect(() => {
    const loadProducts = async () => {
      // 1) Try local data first
      const localCat = localProducts?.[main];
      const localSubItems = Array.isArray(localCat?.[sub]) ? localCat[sub] : null;
      if (localSubItems) {
        let list = localSubItems;
        if (showFitTabs) list = list.filter((p) => p.fit?.toLowerCase() === fit.toLowerCase());
        // attach category/subcategory for UI if needed
        setProducts(list.map(p => ({ ...p, category: main, subcategory: sub })));
        return;
      }

      // 2) Fallback to backend API if no local data exists
      try {
        const res = await fetch('http://localhost:5000/api/products');
        const all = await res.json();

        let filtered = all.filter((p) => (
          (p.category || '').toLowerCase() === main.toLowerCase() &&
          (p.subcategory || '').toLowerCase() === sub.toLowerCase()
        ));
        if (showFitTabs) filtered = filtered.filter((p) => (p.fit || '').toLowerCase() === fit.toLowerCase());
        setProducts(filtered);
      } catch (err) {
        console.error('API fetch failed:', err);
        setProducts([]);
      }
    };

    loadProducts();
  }, [main, sub, fit, showFitTabs]);

  const sorted = [...products].sort((a, b) => {
    if (sort === 'low') return a.price - b.price;
    if (sort === 'high') return b.price - a.price;
    return 0;
  });

  const onSelectFit = (f) => {
    setFit(f);
    const params = new URLSearchParams(location.search);
    params.set('fit', f);
    nav({ pathname: `/category/${main}/${sub}`, search: params.toString() });
  };

  return (
    <main className="max-w-screen-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold capitalize mb-6">
        {sub} {showFitTabs ? `- ${fit}` : ''}
      </h1>

      {showFitTabs && (
        <div className="flex gap-3 mb-6 justify-center">
          {FITS.map((f) => (
            <button
              key={f}
              onClick={() => onSelectFit(f)}
              className={`px-4 py-2 rounded-full border font-medium transition ${
                fit === f
                  ? 'bg-purple-700 text-white border-purple-700'
                  : 'bg-white text-gray-700 hover:bg-purple-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      <div className="flex justify-end mb-4">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border rounded px-3 py-1"
        >
          <option value="">Sort by</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {sorted.length === 0 ? (
        <p className="text-center text-lg">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {sorted.map((p, i) => (
            <ProductCard key={i} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}
