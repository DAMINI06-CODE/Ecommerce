import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [authRequired, setAuthRequired] = useState(false);
  const { show } = useToast();

  const load = () => {
    api.get('/orders')
      .then(res => { setOrders(res.data); setAuthRequired(false); })
      .catch(err => { if (err.response?.status === 401) setAuthRequired(true); setOrders([]); });
  };

  useEffect(load, []);

  const cancel = async (id) => {
    try {
      await api.post('/orders/cancel', { id });
      show('Order cancelled', 'success');
      load();
    } catch (e) {
      show(e.response?.data?.message || 'Cancel failed', 'error');
    }
  };

  if (authRequired) {
    return (
      <div className="max-w-screen-lg mx-auto p-6 text-center">
        <p className="mb-4">Please login to view your orders.</p>
        <Link to="/login" className="text-purple-700 underline">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>
      {orders.length === 0 ? <p>No orders yet</p> : orders.map(o=> (
        <div key={o._id} className="border p-4 rounded mb-3">
          <div className="flex justify-between">
            <div>Order: {o._id}</div>
            <div>{new Date(o.createdAt).toLocaleString()}</div>
          </div>
          <div className="text-sm text-gray-600">Status: {o.status} • Payment: {o.paymentStatus || 'n/a'} ({o.paymentMethod || 'n/a'})</div>
          <div>Total: ₹{o.total}</div>
          <div>Address: {o.address}</div>
          <div className="mt-2">
            {o.items.map(it=> <div key={it.productId}>{it.title} x {it.qty}</div>)}
          </div>
          {o.status !== 'cancelled' && o.status !== 'delivered' && (
            <div className="text-right mt-3">
              <button onClick={()=>cancel(o._id)} className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">Cancel</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
