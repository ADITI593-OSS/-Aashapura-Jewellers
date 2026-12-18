import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Coins,
  Package,
  ShoppingBag,
  Tag,
  Store,
  LogOut,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, logout } = useAuth();

  if (!isAdmin) {
    return (
      <div className="max-w-xl mx-auto my-20 p-8 bg-white rounded-3xl border border-stone-200 text-center space-y-4 shadow-xl">
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h2 className="font-serif-luxury text-xl font-bold text-stone-900">
          Admin Authorization Required
        </h2>
        <p className="text-xs text-stone-500">
          You must be logged in as an administrator to access the Aashapura Jewellers management vault.
        </p>
        <Link
          to="/login"
          className="inline-block px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-[#996515] text-white text-xs font-bold transition-colors"
        >
          Sign In as Admin
        </Link>
      </div>
    );
  }

  const navLinks = [
    { to: '/admin', label: 'Dashboard Overview', icon: LayoutDashboard, exact: true },
    { to: '/admin/gold-rates', label: 'Gold Rate Manager', icon: Coins },
    { to: '/admin/products', label: 'Products & Inventory', icon: Package },
    { to: '/admin/orders', label: 'Customer Orders', icon: ShoppingBag },
    { to: '/admin/coupons', label: 'Coupons & Offers', icon: Tag },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-stone-900 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-stone-200/90 flex flex-col justify-between shrink-0 shadow-xs">
        <div>
          {/* Logo / Brand */}
          <div className="p-5 border-b border-stone-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 p-0.5 flex items-center justify-center shadow-xs">
              <div className="w-full h-full bg-stone-900 rounded-[10px] flex items-center justify-center">
                <span className="font-serif font-bold text-amber-300 text-sm">AJ</span>
              </div>
            </div>
            <div>
              <h2 className="font-serif-luxury text-sm font-bold tracking-tight text-stone-900">
                AASHAPURA
              </h2>
              <div className="flex items-center gap-1.5 -mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[10px] text-stone-500 font-medium uppercase tracking-wider">
                  Admin Panel
                </span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-3 space-y-1 text-xs">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? location.pathname === item.to
                : location.pathname.startsWith(item.to);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium transition-all ${
                    isActive
                      ? 'bg-amber-50 text-amber-900 border-l-3 border-amber-600 font-semibold shadow-xs'
                      : 'text-stone-600 hover:text-stone-950 hover:bg-stone-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-700' : 'text-stone-400'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Sidebar */}
        <div className="p-4 border-t border-stone-100 space-y-1.5">
          <Link
            to="/"
            className="flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-50 rounded-xl transition-colors"
          >
            <Store className="w-4 h-4 text-amber-600" />
            <span>Customer Storefront</span>
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Minimalist Top Bar */}
        <header className="h-14 bg-white border-b border-stone-200/80 px-6 sm:px-10 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-stone-500">
            <span className="font-medium text-stone-800">Zaveri Bazaar Main Vault</span>
            <span>•</span>
            <span>{new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-xs font-medium text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100/70 border border-amber-200/60 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span>View Storefront</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
            <div className="flex items-center gap-2 pl-2 border-l border-stone-200 text-xs">
              <div className="w-7 h-7 rounded-full bg-stone-900 text-amber-300 font-bold flex items-center justify-center text-xs">
                A
              </div>
              <span className="font-semibold text-stone-800 hidden sm:inline">{user?.username || 'Admin'}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 sm:p-10 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
