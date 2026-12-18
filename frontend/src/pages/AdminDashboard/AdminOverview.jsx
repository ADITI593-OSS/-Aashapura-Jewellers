import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/client';
import { useCurrency } from '../../context/CurrencyContext';
import { useGoldRate } from '../../context/GoldRateContext';
import {
  Package,
  ShoppingBag,
  Users,
  DollarSign,
  AlertTriangle,
  Coins,
  ChevronRight,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

export default function AdminOverview() {
  const { formatPrice } = useCurrency();
  const { rates, fetchRates } = useGoldRate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1-Click Rate Quick Updater State
  const [selectedPurity, setSelectedPurity] = useState('22K');
  const [newRateInput, setNewRateInput] = useState('');
  const [updatingRate, setUpdatingRate] = useState(false);
  const [rateFeedback, setRateFeedback] = useState(null);

  const fetchOverview = async () => {
    try {
      const res = await api.get('/orders/admin/overview/');
      setStats(res.data);
    } catch (err) {
      console.error('Failed to load admin overview:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const handleQuickRateUpdate = async (overrideValue = null) => {
    const targetValue = overrideValue !== null ? overrideValue : Number(newRateInput);
    if (!targetValue || targetValue <= 0) return;

    setUpdatingRate(true);
    setRateFeedback(null);
    try {
      await api.post('/gold-rates/update/', {
        purity: selectedPurity,
        rate_per_gram: targetValue,
      });
      await fetchRates();
      await fetchOverview();
      setRateFeedback({
        type: 'success',
        text: `✓ ${selectedPurity} gold rate updated to ₹${targetValue.toLocaleString('en-IN')}/g. All store prices recalculated!`,
      });
      setNewRateInput('');
      setTimeout(() => setRateFeedback(null), 4000);
    } catch (err) {
      setRateFeedback({
        type: 'error',
        text: err.response?.data?.error || 'Failed to update gold rate.',
      });
    } finally {
      setUpdatingRate(false);
    }
  };

  const handleSyncMarketRates = async () => {
    setUpdatingRate(true);
    setRateFeedback(null);
    try {
      const res = await api.post('/gold-rates/sync-live-market/');
      await fetchRates();
      await fetchOverview();
      setRateFeedback({
        type: 'success',
        text: `✓ ${res.data.message}`,
      });
      setTimeout(() => setRateFeedback(null), 5000);
    } catch (err) {
      setRateFeedback({
        type: 'error',
        text: err.response?.data?.error || 'Failed to sync live market rates.',
      });
    } finally {
      setUpdatingRate(false);
    }
  };

  const handlePresetAdjust = (diff) => {
    const current = rates[selectedPurity] || (selectedPurity === '24K' ? 15420 : 14135);
    const nextVal = Math.max(100, current + diff);
    handleQuickRateUpdate(nextVal);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <div className="flex items-center gap-2 text-stone-500 text-xs">
          <RefreshCw className="w-4 h-4 animate-spin text-amber-600" />
          <span>Loading management dashboard...</span>
        </div>
      </div>
    );
  }

  const kpis = [
    { label: 'Total Revenue', val: formatPrice(stats?.total_sales || 0), icon: DollarSign, color: 'text-emerald-700 bg-emerald-50' },
    { label: 'Customer Orders', val: stats?.total_orders || 0, icon: ShoppingBag, color: 'text-amber-700 bg-amber-50' },
    { label: 'Pending Processing', val: stats?.pending_orders || 0, icon: Package, color: 'text-amber-800 bg-amber-100/60' },
    { label: 'Registered Customers', val: stats?.total_customers || 0, icon: Users, color: 'text-indigo-700 bg-indigo-50' },
    { label: 'Active Jewellery Items', val: stats?.total_products || 0, icon: Package, color: 'text-purple-700 bg-purple-50' },
    { label: 'Low Stock Warnings', val: stats?.low_stock_count || 0, icon: AlertTriangle, color: 'text-rose-700 bg-rose-50' },
  ];

  return (
    <div className="space-y-6">
      {/* Title & Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-serif-luxury text-2xl font-bold text-stone-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Minimal business control: live bullion benchmarks, dynamic store pricing, and order queue.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              fetchRates();
              fetchOverview();
            }}
            className="px-3 py-1.5 rounded-lg border border-stone-200 bg-white text-xs font-medium text-stone-700 hover:bg-stone-50 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <RefreshCw className="w-3.5 h-3.5 text-stone-500" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* 1-Click Live Gold Rate Updater Widget (PROMINENT MINIMALIST CARD) */}
      <div className="bg-white rounded-2xl border border-stone-200/90 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-stone-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/60">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-stone-900">
                  Live Indian Gold Bullion Benchmark (Mumbai IBJA)
                </h3>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Real Money Rates Active
                </span>
              </div>
              <p className="text-xs text-stone-500">
                Updating rates here instantly recalculates dynamic prices across the entire customer catalogue.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              onClick={handleSyncMarketRates}
              disabled={updatingRate}
              className="px-3 py-1.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{updatingRate ? 'Syncing...' : 'Sync Live Market Rate'}</span>
            </button>
            <Link
              to="/admin/gold-rates"
              className="text-xs font-semibold text-stone-600 hover:text-amber-800 flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50"
            >
              <span>Logs</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Current Active Rates Display */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { purity: '24K', desc: '99.9% Pure', rate: rates['24K'] || 15420 },
            { purity: '22K', desc: '91.6% Hallmark', rate: rates['22K'] || 14135 },
            { purity: '18K', desc: '75.0% Fine', rate: rates['18K'] || 11565 },
            { purity: '14K', desc: '58.5% Gold', rate: rates['14K'] || 8995 },
          ].map((item) => (
            <button
              key={item.purity}
              onClick={() => setSelectedPurity(item.purity)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                selectedPurity === item.purity
                  ? 'border-amber-500 bg-amber-50/70 ring-1 ring-amber-500 shadow-2xs'
                  : 'border-stone-200 bg-stone-50/60 hover:bg-stone-50 hover:border-stone-300'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-stone-900">{item.purity}</span>
                <span className="text-[10px] text-stone-500">{item.desc}</span>
              </div>
              <p className="text-lg font-bold text-stone-950 font-serif-luxury mt-1">
                ₹{item.rate.toLocaleString('en-IN')}
                <span className="text-[11px] font-normal text-stone-500">/g</span>
              </p>
              <span className="text-[10px] text-stone-400 block mt-0.5">
                10g: ₹{(item.rate * 10).toLocaleString('en-IN')}
              </span>
            </button>
          ))}
        </div>

        {/* Inline Quick Adjustment Tool */}
        <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-stone-700">Quick Adjust {selectedPurity}:</span>
            <button
              onClick={() => handlePresetAdjust(-100)}
              disabled={updatingRate}
              className="px-2.5 py-1 bg-white hover:bg-rose-50 hover:text-rose-700 border border-stone-200 rounded-lg font-medium transition-colors cursor-pointer text-stone-700 shadow-2xs"
            >
              -₹100
            </button>
            <button
              onClick={() => handlePresetAdjust(-50)}
              disabled={updatingRate}
              className="px-2.5 py-1 bg-white hover:bg-rose-50 hover:text-rose-700 border border-stone-200 rounded-lg font-medium transition-colors cursor-pointer text-stone-700 shadow-2xs"
            >
              -₹50
            </button>
            <button
              onClick={() => handlePresetAdjust(+50)}
              disabled={updatingRate}
              className="px-2.5 py-1 bg-white hover:bg-emerald-50 hover:text-emerald-700 border border-stone-200 rounded-lg font-medium transition-colors cursor-pointer text-stone-700 shadow-2xs"
            >
              +₹50
            </button>
            <button
              onClick={() => handlePresetAdjust(+100)}
              disabled={updatingRate}
              className="px-2.5 py-1 bg-white hover:bg-emerald-50 hover:text-emerald-700 border border-stone-200 rounded-lg font-medium transition-colors cursor-pointer text-stone-700 shadow-2xs"
            >
              +₹100
            </button>
          </div>

          {/* Custom exact rate input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleQuickRateUpdate();
            }}
            className="flex items-center gap-2 w-full sm:w-auto"
          >
            <input
              type="number"
              step="1"
              placeholder={`Set ${selectedPurity} (e.g. ₹${rates[selectedPurity] || 14135})`}
              value={newRateInput}
              onChange={(e) => setNewRateInput(e.target.value)}
              className="w-44 px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 placeholder-stone-400"
            />
            <button
              type="submit"
              disabled={updatingRate || !newRateInput}
              className="px-4 py-1.5 bg-stone-900 hover:bg-amber-700 disabled:opacity-50 text-white font-semibold rounded-lg text-xs transition-colors cursor-pointer shadow-2xs"
            >
              {updatingRate ? 'Syncing...' : 'Update & Sync'}
            </button>
          </form>
        </div>

        {/* Feedback message */}
        {rateFeedback && (
          <div
            className={`p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
              rateFeedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                : 'bg-rose-50 text-rose-800 border border-rose-200'
            }`}
          >
            {rateFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
            )}
            <span>{rateFeedback.text}</span>
          </div>
        )}
      </div>

      {/* Minimalist KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 sm:gap-4">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div
              key={i}
              className="p-4 rounded-2xl bg-white border border-stone-200/90 shadow-2xs flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-stone-500 uppercase tracking-tight">
                  {kpi.label}
                </span>
                <div className={`p-1.5 rounded-lg ${kpi.color}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>
              <p className="text-xl sm:text-2xl font-bold font-serif-luxury text-stone-900 mt-2 truncate">
                {kpi.val}
              </p>
            </div>
          );
        })}
      </div>

      {/* Low Stock Alerts & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Low Stock Alerts */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wide flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Low Inventory Stock (&le; 3)</span>
            </h3>
            <Link to="/admin/products" className="text-xs text-amber-700 hover:text-amber-800 font-medium">
              Manage Inventory →
            </Link>
          </div>

          <div className="space-y-2">
            {!stats?.low_stock_items || stats.low_stock_items.length === 0 ? (
              <p className="text-xs text-stone-400 italic py-2">All products well-stocked in vault.</p>
            ) : (
              stats.low_stock_items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-stone-50/80 border border-stone-200/60 text-xs"
                >
                  <div className="min-w-0 pr-3">
                    <h5 className="font-semibold text-stone-900 truncate">{item.name}</h5>
                    <p className="text-[11px] text-stone-500">
                      SKU: {item.sku} • {item.gold_purity}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 shrink-0">
                    {item.stock_quantity} remaining
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="p-5 sm:p-6 rounded-2xl bg-white border border-stone-200/90 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wide flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-amber-600" />
              <span>Recent Customer Orders</span>
            </h3>
            <Link to="/admin/orders" className="text-xs text-amber-700 hover:text-amber-800 font-medium">
              All Orders →
            </Link>
          </div>

          <div className="space-y-2">
            {!stats?.recent_orders || stats.recent_orders.length === 0 ? (
              <p className="text-xs text-stone-400 italic py-2">No recent customer orders found.</p>
            ) : (
              stats.recent_orders.map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-stone-50/80 border border-stone-200/60 text-xs"
                >
                  <div>
                    <h5 className="font-semibold text-stone-900">#{o.order_number}</h5>
                    <p className="text-[11px] text-stone-500">
                      {o.customer_name} • {formatPrice(o.total_amount)}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold border ${
                      o.status === 'delivered'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : o.status === 'processing'
                        ? 'bg-sky-50 text-sky-700 border-sky-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    {o.status_display}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
