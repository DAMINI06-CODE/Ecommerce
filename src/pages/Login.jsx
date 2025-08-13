import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isSignup) {
        await signup(form.name, form.email, form.password);
      } else {
        await login(form.email, form.password);
      }
      nav("/");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-2xl shadow overflow-hidden">
        {/* Left panel */}
        <div className="hidden md:flex flex-col justify-center gap-4 p-8 bg-gradient-to-br from-rose-600 via-pink-600 to-fuchsia-600 text-white">
          <h2 className="text-3xl font-bold">Welcome to ShopEase</h2>
          <p className="text-white/90">Sign in to access your cart, track orders, and enjoy a personalized shopping experience.</p>
          <ul className="text-sm space-y-1 list-disc pl-5">
            <li>Secure login & signup</li>
            <li>One-tap checkout</li>
            <li>Save addresses and reorder quickly</li>
          </ul>
        </div>

        {/* Right panel */}
        <div className="p-8">
          <h1 className="text-2xl font-semibold mb-2">{isSignup ? "Create Account" : "Login"}</h1>
          <p className="text-sm text-gray-600 mb-6">{isSignup ? "Join us in a minute." : "Welcome back."}</p>

          <form onSubmit={submit} autoComplete="off" className="space-y-3">
            {isSignup && (
              <div>
                <label className="text-sm text-gray-600">Full name</label>
                <input
                  required
                  autoComplete="nope"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                  className="w-full border px-3 py-2 rounded mt-1"
                />
              </div>
            )}

            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                required
                type="email"
                autoComplete="nope"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                className="w-full border px-3 py-2 rounded mt-1"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Password</label>
              <input
                required
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Password"
                className="w-full border px-3 py-2 rounded mt-1"
              />
              {isSignup && (
                <p className="text-xs text-gray-500 mt-1">Use 8+ characters with a mix of upper/lowercase, numbers, and symbols.</p>
              )}
            </div>

            <button className="w-full bg-gradient-to-r from-pink-600 to-fuchsia-600 text-white py-2 rounded mt-2" disabled={loading}>
              {loading ? "Please wait..." : isSignup ? "Create account" : "Login"}
            </button>
          </form>

          <div className="mt-6 text-sm text-center">
            {isSignup ? (
              <>
                Already have an account? {" "}
                <button className="text-pink-600 underline" onClick={() => setIsSignup(false)}>Login</button>
              </>
            ) : (
              <>
                New to app? {" "}
                <button className="text-pink-600 underline" onClick={() => setIsSignup(true)}>Create account</button>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
