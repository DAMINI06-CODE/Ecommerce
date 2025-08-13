import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Checkout() {
  const nav = useNavigate();
  const [cart, setCart] = useState({ items: [] });
  const [method, setMethod] = useState('COD');
  const [paying, setPaying] = useState(false);
  const total = useMemo(() => (cart.items||[]).reduce((s,i)=>s+i.price*i.qty,0), [cart]);

  useEffect(() => {
    api.get('/cart').then(r=>setCart(r.data)).catch(()=>setCart({ items: [] }));
  }, []);

  const fakeGateway = async () => {
    await new Promise(r=>setTimeout(r, 1200));
    return { ok: true, paymentId: 'FAKE_'+Date.now() };
  };

  const place = async () => {
    try {
      setPaying(true);
      if (method === 'COD') {
        await api.post('/orders', { items: cart.items, total, address: 'From profile', paymentMethod: method });
        alert('Order placed (COD)');
      } else {
        const res = await fakeGateway();
        if (!res.ok) throw new Error('Payment failed');
        await api.post('/orders', { items: cart.items, total, address: 'From profile', paymentMethod: method, paymentId: res.paymentId, captured: true });
        alert('Payment successful');
      }
      nav('/orders');
    } catch (e) {
      alert(e.response?.data?.message || e.message || 'Payment error');
    } finally {
      setPaying(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h2 className="font-semibold">Select payment method</h2>
          <label className="flex items-center gap-2">
            <input type="radio" name="pm" checked={method==='COD'} onChange={()=>setMethod('COD')} />
            Cash on Delivery
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="pm" checked={method==='CARD'} onChange={()=>setMethod('CARD')} />
            Card (demo)
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="pm" checked={method==='UPI'} onChange={()=>setMethod('UPI')} />
            UPI (demo)
          </label>
        </div>

        <div className="bg-white border rounded p-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold">Order Summary</h2>
            <span className="text-xs px-2 py-0.5 rounded bg-fuchsia-50 text-fuchsia-600 border border-fuchsia-200">{(cart.items||[]).length} items</span>
          </div>
          <div className="space-y-2 max-h-56 overflow-auto">
            {(cart.items||[]).map(it => (
              <div key={it.productId} className="flex justify-between text-sm">
                <span>{it.title} x {it.qty}</span>
                <span>₹{it.price*it.qty}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex justify-between font-semibold">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <button onClick={place} disabled={paying || total===0} className="mt-4 w-full px-5 py-2 rounded-lg text-white bg-gradient-to-r from-pink-600 to-fuchsia-600 shadow hover:opacity-95 disabled:opacity-60">
            {paying ? 'Processing...' : method==='COD' ? 'Place order (COD)' : 'Pay & Place order (demo)'}
          </button>
        </div>
      </div>
    </main>
  );
}
