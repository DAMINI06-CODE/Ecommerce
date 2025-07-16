import { useState } from 'react';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group relative bg-white border rounded-xl shadow-sm hover:shadow-lg transition p-3">
      {/* Like Button */}
      <button
        onClick={() => setLiked(!liked)}
        className="absolute top-3 right-3 bg-white p-1.5 rounded-full shadow hover:scale-110 transition z-10"
      >
        <Heart
          className={`w-5 h-5 ${liked ? 'text-red-500 fill-red-500' : 'text-gray-400'}`}
        />
      </button>

      {/* Product Image */}
      <Link to="#">
        <div className="h-48 w-full flex items-center justify-center bg-gray-50 rounded-md overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-40 object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* Product Info */}
      <div className="mt-3 space-y-1">
        <h2 className="text-sm font-medium text-gray-800 line-clamp-2 min-h-[38px]">
          {product.title}
        </h2>

        {/* Fake Star Rating */}
        <div className="text-yellow-500 text-xs">⭐⭐⭐⭐☆ (124)</div>

        {/* Price & Button */}
        <div className="flex justify-between items-center mt-2">
          <span className="text-lg font-bold text-purple-700">
            ₹{product.price}
          </span>
          <button className="bg-purple-600 text-white text-xs px-3 py-1 rounded-full hover:bg-purple-700 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
