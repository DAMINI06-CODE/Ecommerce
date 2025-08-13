import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

export default function ProductDetails() {
  const { id } = useParams();
  const location = useLocation();
  const nav = useNavigate();
  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  const { show } = useToast();

  useEffect(() => {
    if (product || !id) return;
    (async () => {
      try {
        const r = await fetch(`http://localhost:5000/api/products/${id}`);
        const data = await r.json();
        setProduct({
          _id: data._id,
          title: data.title,
          price: data.price,
          image: data.image,
          description: data.description,
          category: data.category,
          subcategory: data.subcategory,
          fit: data.fit
        });
      } catch {
        // ignore
      }
    })();
  }, [id, product]);

  const buyNow = async () => {
    try {
      setLoading(true);
      await api.post('/orders', {
        items: [{ productId: product._id || product.title, title: product.title, price: product.price, qty: 1 }],
        total: product.price,
        address: 'From profile',
      });
      show('Order placed!', 'success');
      nav('/orders');
    } catch (err) {
      show(err.response?.data?.message || 'Please login to place order', 'error');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async () => {
    try {
      setAdding(true);
      await api.post('/cart', {
        productId: product._id || product.title,
        title: product.title,
        price: product.price,
        qty: 1,
        image: product.image,
      });
      show('Added to cart', 'success');
      window.dispatchEvent(new Event('cart:updated'));
    } catch (err) {
      show(err.response?.data?.message || 'Please login to add to cart', 'error');
    } finally {
      setAdding(false);
    }
  };

  if (!product) return <div className="max-w-screen-xl mx-auto px-4 py-10">Loading...</div>;

  return (
    <main className="max-w-screen-xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white rounded-lg border p-4 flex items-center justify-center">
        <img src={product.image} alt={product.title} className="max-h-96 object-contain" />
      </div>
      <div>
        <h1 className="text-3xl font-semibold">{product.title}</h1>
        <p className="text-gray-600 mt-2">{product.description || 'No description provided.'}</p>
        <div className="mt-4 text-2xl font-bold text-purple-700">₹{product.price}</div>
        <div className="mt-6 flex gap-3">
          <button onClick={buyNow} disabled={loading} className="bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white px-5 py-2 rounded-lg">
            {loading ? 'Processing...' : 'Buy Now'}
          </button>
          <button onClick={addToCart} disabled={adding} className="bg-purple-600 text-white px-5 py-2 rounded-lg">
            {adding ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </main>
  );
}
