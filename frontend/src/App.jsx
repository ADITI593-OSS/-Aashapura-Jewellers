import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import { AuthProvider } from './context/AuthContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { GoldRateProvider } from './context/GoldRateContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChatDrawer from './components/AIChatDrawer';
import VisualSearchModal from './components/VisualSearchModal';

// Pages
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import BudgetFinderPage from './pages/BudgetFinderPage';
import BuildJewelleryPage from './pages/BuildJewelleryPage';
import GiftAdvisorPage from './pages/GiftAdvisorPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrderTrackingPage from './pages/OrderTrackingPage';
import AccountPage from './pages/AccountPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

// Admin
import AdminLayout from './pages/AdminDashboard/AdminLayout';
import AdminOverview from './pages/AdminDashboard/AdminOverview';
import AdminGoldRates from './pages/AdminDashboard/AdminGoldRates';
import AdminProducts from './pages/AdminDashboard/AdminProducts';
import AdminOrders from './pages/AdminDashboard/AdminOrders';
import AdminCoupons from './pages/AdminDashboard/AdminCoupons';

function LayoutWrapper() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const [visualSearchOpen, setVisualSearchOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {!isAdminRoute && (
        <Navbar onOpenVisualSearch={() => setVisualSearchOpen(true)} />
      )}

      <main className="flex-1">
        <Routes>
          {/* Customer Storefront Routes */}
          <Route path="/" element={<HomePage onOpenVisualSearch={() => setVisualSearchOpen(true)} />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/budget-finder" element={<BudgetFinderPage />} />
          <Route path="/build-jewellery" element={<BuildJewelleryPage />} />
          <Route path="/gift-advisor" element={<GiftAdvisorPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success/:orderNumber" element={<OrderSuccessPage />} />
          <Route path="/order-tracking" element={<OrderTrackingPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/wishlist" element={<ProductsPage />} />

          {/* Admin Dashboard Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="gold-rates" element={<AdminGoldRates />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="coupons" element={<AdminCoupons />} />
          </Route>
        </Routes>
      </main>

      {!isAdminRoute && <Footer />}

      {/* Floating AI Shopping Concierge & Visual Search Modal */}
      {!isAdminRoute && <AIChatDrawer />}
      <VisualSearchModal
        isOpen={visualSearchOpen}
        onClose={() => setVisualSearchOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CurrencyProvider>
        <GoldRateProvider>
          <CartProvider>
            <WishlistProvider>
              <BrowserRouter>
                <LayoutWrapper />
              </BrowserRouter>
            </WishlistProvider>
          </CartProvider>
        </GoldRateProvider>
      </CurrencyProvider>
    </AuthProvider>
  );
}
