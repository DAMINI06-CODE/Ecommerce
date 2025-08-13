import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import localProducts from '../data/products';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

export default function SearchPage() {
  const q = useQuery().get('q') || '';
  const [results, setResults] = useState([]);

  useEffect(() => {
    const lc = q.trim().toLowerCase();
    const merged = [];

    // from local data
    Object.entries(localProducts || {}).forEach(([main, subs]) => {
      if (!subs) return;
      Object.entries(subs).forEach(([sub, items]) => {
        if (!Array.isArray(items)) return;
        items.forEach((p) => {
          const title = p.title?.toLowerCase() || '';
          if (title.includes(lc) || main.toLowerCase().includes(lc) || sub.toLowerCase().includes(lc)) {
            merged.push({ ...p, category: main, subcategory: sub });
          }
        });
      });
    });

    setResults(merged);

    // Optional: merge with backend products if needed
    (async () => {
      try {
        const r = await fetch('http://localhost:5000/api/products');
        const all = await r.json();
        const be = (all || []).filter((p) => {
          const title = (p.title || p.name || '').toLowerCase();
          const cat = (p.category || '').toLowerCase();
          const sub = (p.subcategory || '').toLowerCase();
          return title.includes(lc) || cat.includes(lc) || sub.includes(lc);
        });
        if (be.length) setResults((prev) => {
          // de-duplicate by title+image
          const seen = new Set(prev.map(x => `${x.title}|${x.image}`));
          return [...prev, ...be.filter(x => !seen.has(`${x.title}|${x.image}`))];
        });
      } catch {}
    })();
  }, [q]);

  return (
    <main className="max-w-screen-xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Search results for "{q}"</h1>
      {results.length === 0 ? (
        <p>No results found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {results.map((p, i) => (
            <ProductCard key={i} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}



