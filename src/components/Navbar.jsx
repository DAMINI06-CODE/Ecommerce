import React, { useContext, useState, useEffect, useRef } from 'react';
import { FaMapMarkerAlt, FaShoppingCart, FaUser, FaSearch, FaArrowLeft } from 'react-icons/fa';
import LoginModal from './auth/LoginModal';
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [openLogin, setOpenLogin] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentLocation, setCurrentLocation] = useState("");
  const [query, setQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const menuRef = useRef(null);
  const nav = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const seen = sessionStorage.getItem('seenLoginPrompt');
    if (!user && !seen) {
      setOpenLogin(true);
      sessionStorage.setItem('seenLoginPrompt', '1');
    }
  }, [user]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const r = await api.get('/cart');
        setCartCount((r.data.items || []).reduce((s,i)=>s+i.qty,0));
      } catch {
        setCartCount(0);
      }
    };
    loadCart();
    const handler = () => loadCart();
    window.addEventListener('cart:updated', handler);
    return () => window.removeEventListener('cart:updated', handler);
  }, [user]);

  useEffect(() => {
    const saved = localStorage.getItem('currentLocationText');
    if (saved) {
      setCurrentLocation(saved);
      return;
    }
    if (!user?.address && !user?.location?.city && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        try {
          const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
          const data = await r.json();
          const text = data?.address?.city || data?.address?.town || data?.address?.village || 'Your location';
          setCurrentLocation(text);
          localStorage.setItem('currentLocationText', text);
        } catch {}
      }, () => {});
    }
  }, [user]);

  const displayLocation = (typeof user?.address === 'object' ? user?.address?.city || user?.address?.line1 : user?.address) || user?.location?.city || currentLocation || 'Fetching location...';

  const onSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    nav(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const showBack = location.pathname !== '/';
  const hideSearch = location.pathname.startsWith('/cart') || location.pathname.startsWith('/orders') || location.pathname.startsWith('/profile');

  return (
    <>
      <nav className="bg-gradient-to-r from-rose-600 via-pink-600 to-fuchsia-600 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {showBack && (
                <button aria-label="Go back" onClick={() => nav(-1)} className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/20">
                  <FaArrowLeft />
                </button>
              )}
              <Link to="/" className="text-2xl font-extrabold tracking-tight hover:opacity-90 transition">ShopEase</Link>
            </div>

            <div className="hidden md:flex items-center">
              <div className="flex items-center gap-2 bg-white/15 backdrop-blur px-3 py-1.5 rounded-full border border-white/20">
                <FaMapMarkerAlt className="text-white/90" />
                <span className="text-sm truncate max-w-[260px]" title={displayLocation}>{displayLocation}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/cart" className="relative inline-flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition">
                <FaShoppingCart />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-rose-700 text-xs font-semibold px-1.5 rounded-full min-w-[18px] text-center">{cartCount}</span>
                )}
                <span className="hidden sm:inline text-sm">Cart</span>
              </Link>

              {user ? (
                <div className="relative" ref={menuRef}>
                  <button
                    onClick={() => setMenuOpen(v => !v)}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white/15 hover:bg-white/20 border border-white/20 transition"
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                  >
                    <div className="w-8 h-8 rounded-full bg-white/80 text-rose-700 grid place-items-center font-semibold">
                      {user.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <span className="hidden sm:inline text-sm">Hello, {user.name?.split(' ')[0] || 'User'}</span>
                  </button>

                  {menuOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-xl shadow-xl py-2 ring-1 ring-black/5"
                    >
                      <Link to="/profile" className="block px-4 py-2 hover:bg-gray-50" role="menuitem">My Profile</Link>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setOpenLogin(true)}
                  className="bg-white text-rose-700 px-4 py-2 rounded-lg font-medium shadow hover:shadow-md transition"
                >
                  Login / Sign up
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {!hideSearch && (
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <form onSubmit={onSearch} className="flex items-stretch gap-2">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={query}
                  onChange={(e)=>setQuery(e.target.value)}
                  placeholder="Search for products, brands and more"
                  className="w-full pl-10 pr-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
              </div>
              <button className="px-4 py-2 bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white rounded-lg shadow hover:opacity-95">Search</button>
            </form>
          </div>
        </div>
      )}

      {openLogin && <LoginModal close={() => setOpenLogin(false)} />}
    </>
  );
}
