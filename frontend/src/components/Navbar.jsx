import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import GoldRateBar from './GoldRateBar';
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Camera,
  Layers,
  Menu,
  X,
  ChevronDown,
  ShieldAlert,
  Wand2,
  Crown,
  Sparkles,
  PhoneCall,
  Gift,
} from 'lucide-react';

export default function Navbar({ onOpenVisualSearch }) {
  const navigate = useNavigate();
  const { user, isAdmin, logout, isAuthenticated } = useAuth();
  const { currencies, currentCurrency, changeCurrency } = useCurrency();
  const { cart } = useCart();
  const { count: wishlistCount } = useWishlist();

  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const navCategories = [
    { label: 'All Jewellery', path: '/products' },
    { label: 'Rings', path: '/products?category=rings' },
    { label: 'Earrings', path: '/products?category=earrings' },
    { label: 'Necklaces', path: '/products?category=necklaces' },
    { label: 'Bangles & Kadas', path: '/products?category=bangles' },
    { label: 'Mangalsutras', path: '/products?category=mangalsutra' },
    { label: '🪙 24K Gold Coins', path: '/products?category=coins' },
    { label: '👑 Rivaah (Bridal)', path: '/products?category=bridal-jewellery' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs border-b border-stone-200">
      {/* 1. Live Gold Rate Top Strip */}
      <GoldRateBar />

      {/* 2. Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-4">
          {/* Mobile Menu Button & Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-700 hover:text-[#832729]"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Clean Brand Monogram & Name */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-full bg-[#832729] flex items-center justify-center text-amber-300 shadow-sm group-hover:scale-105 transition-transform">
                <Crown className="w-5 h-5 text-amber-300" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif-luxury text-xl sm:text-2xl font-bold tracking-wide text-stone-900 group-hover:text-[#832729] transition-colors leading-none">
                  AASHAPURA
                </span>
                <span className="text-[9px] tracking-[0.25em] text-[#832729] font-bold uppercase mt-1">
                  JEWELLERS • SINCE 1988
                </span>
              </div>
            </Link>
          </div>

          {/* Center Search Bar */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl mx-4 lg:mx-8 relative"
          >
            <input
              type="text"
              placeholder="Search gold rings, diamond necklaces, mangalsutras, coins..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-24 py-2.5 bg-stone-50 hover:bg-white border border-stone-300 focus:border-[#832729] rounded-full text-xs sm:text-sm text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#832729]/20 transition-all shadow-xs"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <button
              type="button"
              onClick={onOpenVisualSearch}
              title="Search by Jewellery Photo"
              className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 text-xs bg-white hover:bg-stone-100 text-[#832729] border border-stone-200 rounded-full flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
            >
              <Camera className="w-3.5 h-3.5 text-[#832729]" />
              <span className="text-[11px] font-semibold hidden sm:inline">Photo</span>
            </button>
          </form>

          {/* Right Action Icons (Currency, Wishlist, Cart, Login) */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Currency Selector */}
            <select
              value={currentCurrency.code}
              onChange={(e) => changeCurrency(e.target.value)}
              className="hidden sm:block bg-stone-50 border border-stone-200 rounded-lg px-2 py-1.5 text-xs font-semibold text-stone-700 cursor-pointer focus:outline-none"
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>

            {/* AI Budget Finder Link */}
            <Link
              to="/budget-finder"
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-[#832729] bg-[#FAF5E6] border border-amber-300/60 hover:bg-[#832729] hover:text-white transition-all shadow-2xs"
            >
              <Wand2 className="w-3.5 h-3.5 text-[#832729]" />
              <span>Budget AI</span>
            </Link>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-stone-700 hover:text-[#832729] transition-colors"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#832729] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="relative p-2 text-stone-700 hover:text-[#832729] transition-colors"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.total_items > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#832729] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cart.total_items}
                </span>
              )}
            </Link>

            {/* Account / User Menu */}
            <div className="relative">
              {isAuthenticated ? (
                <div>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-1 p-1 rounded-full hover:bg-stone-100 text-stone-800 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#832729] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      {user.first_name ? user.first_name[0] : user.username[0].toUpperCase()}
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-stone-500" />
                  </button>

                  {userMenuOpen && (
                    <div
                      className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-stone-200 py-2 z-50 text-xs"
                      onMouseLeave={() => setUserMenuOpen(false)}
                    >
                      <div className="px-4 py-2 border-b border-stone-100">
                        <p className="font-semibold text-stone-900 truncate">
                          {user.first_name ? `${user.first_name} ${user.last_name}` : user.username}
                        </p>
                        <p className="text-stone-500 truncate text-[11px]">{user.email}</p>
                        {isAdmin && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-amber-100 text-[#832729] font-bold rounded text-[10px]">
                            Store Admin
                          </span>
                        )}
                      </div>

                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-[#832729] font-semibold"
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          Admin Dashboard
                        </Link>
                      )}

                      <Link
                        to="/account"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-stone-700"
                      >
                        <User className="w-3.5 h-3.5" />
                        My Profile & Orders
                      </Link>

                      <Link
                        to="/order-tracking"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-stone-50 text-stone-700"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        Track Order
                      </Link>

                      <button
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                          navigate('/');
                        }}
                        className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-rose-50 text-rose-600 border-t border-stone-100 mt-1 cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="px-3.5 py-2 text-xs font-bold text-white bg-[#832729] hover:bg-[#681C23] rounded-xl transition-all shadow-xs flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* 3. Clean, Horizontal Category Navigation (Desktop) */}
        <nav className="hidden lg:flex items-center justify-between border-t border-stone-100 py-3 text-xs font-semibold text-stone-700">
          {navCategories.map((cat, idx) => (
            <Link
              key={idx}
              to={cat.path}
              className="hover:text-[#832729] transition-colors py-1 hover:border-b-2 hover:border-[#832729]"
            >
              {cat.label}
            </Link>
          ))}
          <span className="text-stone-300">|</span>
          <Link
            to="/gift-advisor"
            className="flex items-center gap-1 text-emerald-800 hover:text-emerald-950 font-bold"
          >
            <Gift className="w-3.5 h-3.5 text-emerald-600" />
            <span>Gift Advisor</span>
          </Link>
        </nav>
      </div>

      {/* 4. Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          <form onSubmit={handleSearch} className="relative mb-3">
            <input
              type="text"
              placeholder="Search jewellery..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#832729]"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          </form>

          <div className="grid grid-cols-2 gap-2 text-xs font-medium text-stone-700">
            {navCategories.map((cat, idx) => (
              <Link
                key={idx}
                to={cat.path}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 bg-stone-50 rounded-lg hover:bg-[#832729] hover:text-white transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-stone-200 flex flex-col gap-2">
            <Link
              to="/budget-finder"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 bg-[#FAF5E6] text-[#832729] rounded-lg text-xs font-bold"
            >
              <Wand2 className="w-4 h-4 text-[#832729]" />
              <span>AI Budget Finder</span>
            </Link>
            <Link
              to="/gift-advisor"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-bold"
            >
              <Gift className="w-4 h-4 text-emerald-600" />
              <span>Gift Advisor</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
