import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, ShieldCheck, ArrowRight, Sparkles, User } from 'lucide-react';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await login(email, password);
    if (res.success) {
      if (res.user?.role === 'ADMIN') {
        navigate('/admin');
      } else {
        navigate('/account');
      }
    } else {
      setError(res.error);
    }
  };

  const handleQuickLogin = (quickEmail, quickPassword) => {
    setEmail(quickEmail);
    setPassword(quickPassword);
    login(quickEmail, quickPassword).then((res) => {
      if (res.success) {
        if (res.user?.role === 'ADMIN') {
          navigate('/admin');
        } else {
          navigate('/account');
        }
      }
    });
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-stone-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#996515] p-0.5 flex items-center justify-center mx-auto shadow-md">
            <div className="w-full h-full bg-[#0B1120] rounded-full flex items-center justify-center">
              <span className="font-serif font-bold text-[#D4AF37] text-lg">AJ</span>
            </div>
          </div>
          <h2 className="font-serif-luxury text-2xl font-bold text-stone-900">
            Sign In to Aashapura
          </h2>
          <p className="text-xs text-stone-500">
            Access your orders, saved jewellery pieces, and live price protection.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 text-center font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your.name@example.com"
                className="w-full pl-9 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            </div>
          </div>

          <div>
            <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full pl-9 pr-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-stone-950 hover:bg-[#996515] text-white font-bold rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        {/* Quick Demo Logins for Examiner */}
        <div className="pt-2 border-t border-stone-100 space-y-2">
          <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider text-center">
            Instant Demo Logins:
          </p>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleQuickLogin('admin@aashapura.com', 'Admin@123')}
              className="p-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[#996515] font-bold text-center cursor-pointer transition-colors"
            >
              👑 Store Admin
            </button>
            <button
              onClick={() => handleQuickLogin('priya.sharma@example.com', 'Customer@123')}
              className="p-2.5 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-800 font-bold text-center cursor-pointer transition-colors"
            >
              💎 Customer User
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-stone-500 pt-2">
          New to Aashapura Jewellers?{' '}
          <Link to="/register" className="font-bold text-[#996515] hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
