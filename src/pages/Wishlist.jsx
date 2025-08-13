import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';
import { FaHeart, FaTrash, FaShoppingCart } from 'react-icons/fa';
import api from '../api/axios';

export default function Wishlist() {
  const { user } = useContext(AuthContext);
  const { show } = useToast();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState(null);
  const [addingToCart, setAddingToCart] = useState(null);

  useEffect(() => {
    if (user) {
      loadWishlist();
    }
  }, [user]);

  const loadWishlist = async () => {
    try {
      setLoading(true);
      const response = await api.get('/wishlist');
      setWishlist(response.data);
    } catch (err) {
      show('Failed to load wishlist', 'error');
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    try {
      setRemoving(productId);
      await api.delete(`/wishlist/${productId}`);
      setWishlist(prev => prev.filter(item => item.product.productId !== productId));
      show('Removed from wishlist', 'success');
    } catch (err) {
      show('Failed to remove from wishlist', 'error');
    } finally {
      setRemoving(null);
    }
  };

  const addToCart = async (product) => {
    try {
      setAddingToCart(product.productId);
      await api.post('/cart', {
        productId: product.productId,
        title: product.title,
        price: product.price,
        qty: 1,
        image: product.image,
      });
      show('Added to cart', 'success');
      window.dispatchEvent(new Event('cart:updated'));
    } catch (err) {
      show(err.response?.data?.message || 'Failed to add to cart', 'error');
    } finally {
      setAddingToCart(null);
    }
  };

  if (!user) {
    return (
      <div className="max-w-6xl mx-auto p-6 text-center">
        <div className="bg-white rounded-xl border shadow-sm p-8">
          <FaHeart className="mx-auto text-4xl text-pink-500 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Sign in to view your wishlist</h2>
          <p className="text-gray-600 mb-6">Save your favorite items and access them anytime</p>
          <Link to="/login" className="bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white px-6 py-3 rounded-lg font-medium">
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your wishlist...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
        <p className="text-gray-600">
          {wishlist.length === 0 ? 'No items in your wishlist' : `${wishlist.length} item${wishlist.length !== 1 ? 's' : ''} in your wishlist`}
        </p>
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-white rounded-xl border shadow-sm p-8 text-center">
          <FaHeart className="mx-auto text-6xl text-gray-300 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">Start adding items you love to your wishlist</p>
          <Link to="/" className="bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white px-6 py-3 rounded-lg font-medium">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlist.map((item) => (
            <div key={item._id} className="bg-white rounded-xl border shadow-sm overflow-hidden hover:shadow-lg transition">
              <div className="relative">
                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="w-full h-48 object-cover"
                />
                <button
                  onClick={() => removeFromWishlist(item.product.productId)}
                  disabled={removing === item.product.productId}
                  className="absolute top-3 right-3 bg-white p-2 rounded-full shadow hover:bg-red-50 transition"
                >
                  <FaTrash className={`w-4 h-4 ${removing === item.product.productId ? 'text-gray-400' : 'text-red-500'}`} />
                </button>
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                  {item.product.title}
                </h3>
                
                {item.product.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {item.product.description}
                  </p>
                )}
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-purple-700">₹{item.product.price}</span>
                  <span className="text-xs text-gray-500">
                    Added {new Date(item.createdAt).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="flex gap-2">
                  <Link
                    to={`/product/${item.product.productId}`}
                    className="flex-1 bg-gray-100 text-gray-800 text-center py-2 rounded-lg hover:bg-gray-200 transition"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => addToCart(item.product)}
                    disabled={addingToCart === item.product.productId}
                    className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition flex items-center justify-center gap-2"
                  >
                    {addingToCart === item.product.productId ? (
                      'Adding...'
                    ) : (
                      <>
                        <FaShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

