import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import localProducts from '../data/products';

// Define all subcategories per main category
const subcategoriesMap = {
  clothes: ['men', 'women', 'children'],
  jewellery: ['men', 'women', 'children'],
  accessories: ['men', 'women', 'children'],
  electronics: ['mobiles', 'laptops', 'tv'], // ✅ Added TV
  footwear: ['men', 'women', 'children'],
  decor: ['wall art', 'furniture'],
};

// Map API fallback categories (used only if no local data exists)
const API_CATEGORY_MAP = {
  electronics: 'smartphones',
  accessories: 'mens-watches',
  footwear: 'mens-shoes',
  decor: 'home-decoration',
};

export default function CategoryPage() {
  const { main } = useParams();
  const [allProducts, setAllProducts] = useState([]);
  const subs = subcategoriesMap[main] || [];

  useEffect(() => {
    const loadProducts = async () => {
      const localData = localProducts[main];

      if (localData && Object.keys(localData).length > 0) {
        // Combine products across all subcategories under current category
        const merged = Object.values(localData).flat();
        setAllProducts(merged);
        return;
      }

      // Use API only if local data not found
      const categorySlug = API_CATEGORY_MAP[main] || main;
      const url = `https://dummyjson.com/products/category/${categorySlug}`;

      try {
        const res = await fetch(url);
        const data = await res.json();
        const items = data.products || data;

        const mapped = items.map((p) => ({
          title: p.title,
          price: Math.floor(p.price * 80),
          image: p.thumbnail || p.images?.[0] || '',
        }));

        setAllProducts(mapped);
      } catch (err) {
        console.error('API fetch failed:', err);
        setAllProducts([]);
      }
    };

    loadProducts();
  }, [main]);

  return (
    <main className="max-w-screen-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold capitalize mb-6">{main}</h1>

      {/* Subcategory Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mb-10">
        {subs.map((sub) => (
          <Link
            key={sub}
            to={`/category/${main}/${sub}`}
            className="border p-4 rounded shadow text-center hover:shadow-md transition"
          >
            <p className="text-xl font-medium capitalize">{sub}</p>
          </Link>
        ))}
      </div>

      {/* Products Grid */}
      <h2 className="text-2xl font-semibold mb-4 text-center md:text-left">
        Explore all {main}
      </h2>

      {allProducts.length === 0 ? (
        <p className="text-center text-lg">No products found.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {allProducts.map((p, i) => (
            <ProductCard key={i} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}
