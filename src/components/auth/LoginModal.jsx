import React, { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';

const strongPwd = (pwd) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/.test(pwd);

export default function LoginModal({ close }) {
  const { login, signup, updateProfile } = useContext(AuthContext);
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '' });
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      if (!form.email || !form.password || (mode === 'signup' && !form.name)) {
        return alert('Please fill all required fields');
      }
      if (mode === 'signup' && !strongPwd(form.password)) {
        return alert('Password must be 8+ chars with upper, lower, number and symbol');
      }
      setLoading(true);
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await signup(form.name, form.email, form.password);
        if (form.address) {
          await updateProfile({ address: form.address });
        }
      }
      setLoading(false);
      close();
      window.location.href = '/';
    } catch (err) {
      setLoading(false);
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white w-96 rounded-lg p-6">
        <h3 className="text-xl font-semibold mb-4">{mode === 'login' ? 'Login' : 'Create account'}</h3>

        {mode === 'signup' && (
          <input name="name" autoComplete="nope" required value={form.name} onChange={change} placeholder="Name" className="w-full p-2 border rounded mb-2" />
        )}

        <form onSubmit={(e)=>{e.preventDefault(); handleSubmit();}} autoComplete="off">
          <input
            name="email"
            autoComplete="nope"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            inputMode="email"
            required
            type="email"
            value={form.email}
            onChange={change}
            placeholder="Email"
            className="w-full p-2 border rounded mb-2"
          />
          <input
            name="password"
            autoComplete="new-password"
            required
            type="password"
            value={form.password}
            onChange={change}
            placeholder="Password"
            className="w-full p-2 border rounded mb-2"
          />
        </form>

        {mode === 'signup' && (
          <>
            <input name="address" autoComplete="nope" value={form.address} onChange={change} placeholder="Address (optional)" className="w-full p-2 border rounded mb-2" />
            <button
              onClick={async () => {
                if (!navigator.geolocation) return alert('Geolocation not supported');
                navigator.geolocation.getCurrentPosition(async (pos) => {
                  const lat = pos.coords.latitude;
                  const lon = pos.coords.longitude;
                  try {
                    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
                    const data = await r.json();
                    setForm(form => ({ ...form, address: data.display_name || form.address }));
                  } catch {
                    alert('Reverse geocode failed');
                  }
                }, () => alert('Location permission denied'));
              }}
              className="text-sm underline mb-2"
            >
              Use current location
            </button>
          </>
        )}

        <button onClick={handleSubmit} disabled={loading} className="w-full bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white py-2 rounded">
          {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}
        </button>

        <div className="text-sm mt-4 text-center">
          {mode === 'login' ? (
            <span>New here? <button onClick={() => setMode('signup')} className="text-pink-600 underline">Create account</button></span>
          ) : (
            <span>Already have an account? <button onClick={() => setMode('login')} className="text-pink-600 underline">Login</button></span>
          )}
        </div>

        <button onClick={close} className="mt-3 text-gray-600 underline block mx-auto">Close</button>
      </div>
    </div>
  );
}
