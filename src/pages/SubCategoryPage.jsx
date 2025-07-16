import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import localProducts from '../data/products';

const FIT_CATEGORIES = ['clothes', 'jewellery'];
const FITS = ['traditional', 'western', 'casual'];

export default function SubCategoryPage() {
  const { main, sub } = useParams();
  const [fit, setFit] = useState('traditional');
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState('');

  const showFitTabs = FIT_CATEGORIES.includes(main);

  useEffect(() => {
    const loadProducts = async () => {
      const localData = localProducts?.[main]?.[sub] || [];

      // ✅ Use local data for applicable categories
      const filtered = showFitTabs
        ? localData.filter((p) => p.fit === fit)
        : localData;

      if (filtered.length > 0) {
        setProducts(filtered);
        return;
      }

      // ✅ API fallback for decor only
      if (main === 'decor') {
        try {
          const res = await fetch('https://dummyjson.com/products?limit=100');
          const data = await res.json();
          const items = data.products || [];

          let matched = [];

          // ✅ Smart filter based on subcategory
          if (sub === 'wall art') {
            matched = items.filter((p) =>
              ['painting', 'frame', 'poster', 'art', 'canvas', 'wall'].some((keyword) =>
                p.title.toLowerCase().includes(keyword)
              )
            );
          } else if (sub === 'furniture') {
            matched = items.filter((p) =>
              ['sofa', 'table', 'cabinet', 'chair', 'desk', 'furniture'].some((keyword) =>
                p.title.toLowerCase().includes(keyword)
              )
            );
          } else {
            matched = items.filter((p) =>
              p.title.toLowerCase().includes(sub.toLowerCase())
            );
          }

          const mapped = matched.map((p) => ({
            title: p.title,
            price: Math.floor(p.price * 80),
            image: p.thumbnail || p.images?.[0] || ''
          }));

          setProducts(mapped);
        } catch (err) {
          console.error('API fetch failed:', err);
          setProducts([]);
        }
      } else {
        setProducts([]);
      }
    };

    loadProducts();
  }, [main, sub, fit]);

  const sorted = [...products].sort((a, b) => {
    if (sort === 'low') return a.price - b.price;
    if (sort === 'high') return b.price - a.price;
    return 0;
  });

  return (
    <main className="max-w-screen-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold capitalize mb-6">
        {sub} {showFitTabs ? `- ${fit}` : ''}
      </h1>

      {/* ✅ Fit Tabs for clothes/jewellery */}
      {showFitTabs && (
        <div className="flex gap-3 mb-6 justify-center">
          {FITS.map((f) => (
            <button
              key={f}
              onClick={() => setFit(f)}
              className={`px-4 py-2 rounded-full border font-medium transition ${
                fit === f
                  ? 'bg-purple-700 text-white'
                  : 'bg-white text-gray-700 hover:bg-purple-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {/* ✅ Sort Dropdown */}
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

      {/* ✅ Product Grid */}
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
