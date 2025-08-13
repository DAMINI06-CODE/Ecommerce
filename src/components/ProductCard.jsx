import { useState, useEffect, useContext } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';
import { AuthContext } from '../context/AuthContext';

const ProductCard = ({ product }) => {
  const { user } = useContext(AuthContext);
  const [liked, setLiked] = useState(false);
  const [adding, setAdding] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const { show } = useToast();

  const to = product._id
    ? `/product/${product._id}`
    : { pathname: '/product/local', state: { product } };

  // Check if product is in wishlist
  useEffect(() => {
    if (user && (product.productId || product._id || product.title)) {
      checkWishlistStatus();
    }
  }, [user, product.productId, product._id, product.title]);

  const checkWishlistStatus = async () => {
    try {
      const productId = product.productId || product._id || product.title;
      const response = await api.get(`/wishlist/check/${productId}`);
      setLiked(response.data.inWishlist);
    } catch (err) {
      // Ignore errors for wishlist check
    }
  };

  const toggleWishlist = async () => {
    if (!user) {
      show('Please login to add items to wishlist', 'error');
      return;
    }

    try {
      setWishlistLoading(true);
      const productId = product.productId || product._id || product.title;
      if (liked) {
        await api.delete(`/wishlist/${productId}`);
        setLiked(false);
        show('Removed from wishlist', 'success');
      } else {
        await api.post('/wishlist', {
          productId: productId,
          title: product.title,
          price: product.price,
          image: product.image,
          description: product.description,
          category: product.category,
          subcategory: product.subcategory
        });
        setLiked(true);
        show('Added to wishlist', 'success');
      }
    } catch (err) {
      show(err.response?.data?.message || 'Failed to update wishlist', 'error');
    } finally {
      setWishlistLoading(false);
    }
  };

  const addToCart = async () => {
    try {
      setAdding(true);
      const payload = {
        productId: product._id || product.title,
        title: product.title,
        price: product.price,
        qty: 1,
        image: product.image,
      };
      await api.post('/cart', payload);
      show('Added to cart', 'success');
      window.dispatchEvent(new Event('cart:updated'));
    } catch (err) {
      show(err.response?.data?.message || 'Please login to add to cart', 'error');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="group relative bg-white border rounded-xl shadow-sm hover:shadow-lg transition p-3">
      <button
        onClick={toggleWishlist}
        disabled={wishlistLoading}
        className="absolute top-3 right-3 bg-white p-1.5 rounded-full shadow hover:scale-110 transition z-10"
      >
        <Heart
          className={`w-5 h-5 ${liked ? 'text-red-500 fill-red-500' : 'text-gray-400'} ${wishlistLoading ? 'animate-pulse' : ''}`}
        />
      </button>

      <Link to={to} state={product._id ? undefined : { product }}>
        <div className="h-48 w-full flex items-center justify-center bg-gray-50 rounded-md overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-40 object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      <div className="mt-3 space-y-1">
        <h2 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[38px]">
          {product.title}
        </h2>

        {product.description && (
          <p className="text-xs text-gray-600 line-clamp-2 min-h-[32px]">
            {product.description}
          </p>
        )}

        <div className="text-yellow-500 text-xs">⭐⭐⭐⭐☆ (124)</div>

        <div className="flex justify-between items-center mt-2 gap-2">
          <span className="text-lg font-bold text-purple-700">₹{product.price}</span>
          <div className="flex gap-2">
            <Link to={to} state={product._id ? undefined : { product }} className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-full hover:bg-gray-200 transition">
              View
            </Link>
            <button onClick={addToCart} disabled={adding} className="bg-purple-600 text-white text-xs px-3 py-1 rounded-full hover:bg-purple-700 transition">
              {adding ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
