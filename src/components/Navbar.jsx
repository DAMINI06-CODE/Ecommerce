import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FaSearch, FaUser, FaShoppingCart, FaMapMarkerAlt } from 'react-icons/fa';

export default function Navbar() {
  const nav = useNavigate();
  const [query, setQuery] = useState('');
  const [loc, setLoc] = useState('');

  // 📍 Auto-detect city using Geolocation + OpenStreetMap API
  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async ({ coords }) => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${coords.latitude}&lon=${coords.longitude}&format=json`
        );
        const j = await res.json();
        setLoc(j.address?.city || j.address?.town || j.address?.state || '');
      } catch (err) {
        console.error('Location fetch failed', err);
      }
    });
  }, []);

  // 🔍 Handle Search Submit
  const doSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    nav(`/search?q=${encodeURIComponent(query.trim())}`);
    setQuery('');
  };

  return (
    <nav className="bg-purple-700 text-white px-4 sm:px-6 py-3 shadow-md sticky top-0 z-50 flex items-center gap-4">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold">
        ShopEase
      </Link>

      {/* Search bar (hidden on small screens) */}
      <form onSubmit={doSearch} className="flex-grow max-w-xl hidden sm:flex mx-auto">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for products, brands and more"
          className="flex-grow px-4 py-2 rounded-l text-sm bg-white text-gray-800 focus:outline-none"
          aria-label="Search input"
        />
        <button className="bg-white text-purple-700 px-4 rounded-r flex items-center" aria-label="Search button">
          <FaSearch />
        </button>
      </form>

      {/* Right-side icons */}
      <div className="flex items-center gap-4">
        {loc && (
          <span className="hidden md:inline-flex items-center text-sm">
            <FaMapMarkerAlt className="mr-1" />
            {loc}
          </span>
        )}
        <Link to="/profile" className="hover:text-gray-300" aria-label="Profile">
          <FaUser size={18} />
        </Link>
        <Link to="/cart" className="hover:text-gray-300" aria-label="Cart">
          <FaShoppingCart size={18} />
        </Link>
      </div>
    </nav>
  );
}
