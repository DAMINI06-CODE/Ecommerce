import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [authRequired, setAuthRequired] = useState(false);
  const nav = useNavigate();

  const load = async () => {
    try {
      const res = await api.get('/cart');
      setCart(res.data);
      setAuthRequired(false);
    } catch (err) {
      if (err.response?.status === 401) setAuthRequired(true);
      setCart({ items: [] });
    }
  };

  useEffect(() => { load(); }, []);

  const updateQty = async (item, qty) => {
    await api.post('/cart', { productId: item.productId, title: item.title, price: item.price, qty, image: item.image });
    await load();
  };

  const remove = async (productId) => {
    await api.delete(`/cart/${productId}`);
    await load();
  };

  const placeOrder = async () => {
    const total = cart.items.reduce((s,i)=>s+i.price*i.qty,0);
    await api.post('/orders', { items: cart.items, total, address: 'From profile' });
    alert('Order placed');
    setCart({ items: [] });
    nav('/orders');
  };

  if (authRequired) {
    return (
      <div className="max-w-screen-lg mx-auto p-6 text-center">
        <p className="mb-4">Please login to view your cart.</p>
        <Link to="/login" className="text-purple-700 underline">Go to Login</Link>
      </div>
    );
  }

  const total = cart.items.reduce((s,i)=>s+i.price*i.qty,0);

  return (
    <div className="max-w-screen-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Cart</h1>
      {cart.items.length === 0 ? <p>No items</p> : (
        <div className="space-y-4">
          {cart.items.map(it=> (
            <div key={it.productId} className="flex items-center gap-4 border p-3 rounded">
              <img src={it.image} alt="" className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <h3 className="font-semibold">{it.title}</h3>
                <p>₹{it.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={()=>updateQty(it, Math.max(1, it.qty-1))} className="px-2">-</button>
                <span>{it.qty}</span>
                <button onClick={()=>updateQty(it, it.qty+1)} className="px-2">+</button>
                <button onClick={()=>remove(it.productId)} className="ml-4 text-red-600">Remove</button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-end gap-3">
            <div className="mr-auto font-semibold">Total: ₹{total}</div>
            <button
              onClick={()=>nav('/checkout')}
              className="px-5 py-2 rounded-lg text-white bg-gradient-to-r from-pink-600 to-fuchsia-600 shadow hover:opacity-95 transition"
            >
              Checkout
            </button>
            <button
              onClick={placeOrder}
              className="px-5 py-2 rounded-lg text-white bg-gradient-to-r from-emerald-600 to-green-600 shadow hover:opacity-95 transition"
            >
              Place order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
