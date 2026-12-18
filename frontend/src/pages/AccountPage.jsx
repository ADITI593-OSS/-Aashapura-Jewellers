import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import {
  User,
  MapPin,
  Package,
  Heart,
  Download,
  Truck,
  Plus,
  ShieldCheck,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

export default function AccountPage() {
  const { user, logout } = useAuth();
  const { formatPrice } = useCurrency();

  const [activeTab, setActiveTab] = useState('orders'); // 'orders', 'addresses', 'profile'
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [ordersRes, addrRes] = await Promise.all([
          api.get('/orders/my-orders/'),
          api.get('/auth/addresses/'),
        ]);
        setOrders(ordersRes.data || []);
        setAddresses(addrRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingOrders(false);
      }
    };
    fetchUserData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Profile Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0B1120] text-white border border-[#D4AF37]/30 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#D4AF37] to-[#996515] p-0.5 flex items-center justify-center">
            <div className="w-full h-full bg-[#0B1120] rounded-full flex items-center justify-center text-xl font-bold text-[#D4AF37]">
              {user?.first_name ? user.first_name[0] : 'A'}
            </div>
          </div>
          <div>
            <h1 className="font-serif-luxury text-2xl font-bold text-white">
              {user?.first_name ? `${user.first_name} ${user.last_name}` : user?.username}
            </h1>
            <p className="text-xs text-stone-400 mt-0.5">{user?.email} • {user?.phone || 'No phone set'}</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider">
              Privileged Patron
            </span>
          </div>
        </div>

        <button
          onClick={logout}
          className="px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-rose-900/60 text-stone-300 hover:text-white text-xs font-semibold self-start sm:self-auto transition-colors cursor-pointer"
        >
          Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-stone-200 pb-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Order History ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'addresses'
              ? 'bg-stone-900 text-white shadow-xs'
              : 'text-stone-600 hover:bg-stone-100'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Saved Addresses ({addresses.length})</span>
        </button>
      </div>

      {/* Tab: Orders */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {loadingOrders ? (
            <p className="text-xs text-stone-500 italic">Loading your orders...</p>
          ) : orders.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8 space-y-3">
              <Package className="w-10 h-10 text-stone-300 mx-auto" />
              <h3 className="font-serif-luxury text-base font-bold text-stone-900">
                No orders placed yet
              </h3>
              <p className="text-xs text-stone-500">
                Discover our royal hallmarked collections to place your first order.
              </p>
              <Link
                to="/products"
                className="inline-block px-5 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold"
              >
                Browse Catalog
              </Link>
            </div>
          ) : (
            orders.map((o) => (
              <div
                key={o.id}
                className="p-6 rounded-3xl bg-white border border-stone-200 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-3 text-xs">
                  <div>
                    <span className="font-bold text-stone-900 text-sm">
                      Order #{o.order_number}
                    </span>
                    <p className="text-[11px] text-stone-400 mt-0.5">
                      Placed on {new Date(o.created_at).toLocaleDateString()} • {o.items?.length} items
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-[#996515] border border-amber-200">
                      {o.status_display}
                    </span>
                    <a
                      href={`http://127.0.0.1:8000/api/orders/${o.order_number}/invoice/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5 text-[#996515]" />
                      <span>PDF</span>
                    </a>
                    <Link
                      to={`/order-tracking?order=${o.order_number}`}
                      className="px-3 py-1 bg-stone-900 hover:bg-[#996515] text-white rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Track</span>
                    </Link>
                  </div>
                </div>

                {/* Items preview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {o.items?.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 p-2 bg-stone-50 rounded-xl text-xs">
                      <img
                        src={item.product_image}
                        alt=""
                        className="w-12 h-12 object-cover rounded-lg border border-stone-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-stone-900 truncate">{item.product_name}</p>
                        <p className="text-[10px] text-stone-500">
                          {item.gold_purity} ({item.gold_weight}g) • Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-bold text-stone-900 shrink-0">
                        {formatPrice(item.total_price)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab: Addresses */}
      {activeTab === 'addresses' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-900 text-sm">{addr.full_name}</span>
                {addr.is_default && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-[#996515]">
                    Default
                  </span>
                )}
              </div>
              <p className="text-stone-600">{addr.house_flat}, {addr.street}</p>
              <p className="text-stone-600">{addr.city}, {addr.state} - {addr.pin_code}</p>
              <p className="text-stone-500 pt-1">Phone: {addr.phone}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
