import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../api/client';
import { useCurrency } from '../context/CurrencyContext';
import {
  Search,
  Truck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Download,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
} from 'lucide-react';

export default function OrderTrackingPage() {
  const [searchParams] = useSearchParams();
  const initialOrder = searchParams.get('order') || '';

  const [orderNumberInput, setOrderNumberInput] = useState(initialOrder);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { formatPrice } = useCurrency();

  const fetchTracking = async (numberToTrack) => {
    const num = numberToTrack || orderNumberInput;
    if (!num.trim()) return;
    setLoading(true);
    setError('');

    try {
      const res = await api.get(`/orders/track/${num.trim()}/`);
      setOrder(res.data);
    } catch (err) {
      setError('Order not found. Please verify the order number on your invoice.');
      setOrder(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrder) {
      fetchTracking(initialOrder);
    }
  }, [initialOrder]);

  const milestones = [
    { title: 'Order Placed', status: 'PLACED' },
    { title: 'Payment Confirmed', status: 'PAYMENT_CONFIRMED' },
    { title: 'Processing & Crafting', status: 'PROCESSING' },
    { title: 'Quality Checked & Packed', status: 'PACKED' },
    { title: 'Dispatched in Transit', status: 'SHIPPED' },
    { title: 'Out for Delivery', status: 'OUT_FOR_DELIVERY' },
    { title: 'Delivered', status: 'DELIVERED' },
  ];

  const currentStatusIndex = order
    ? milestones.findIndex((m) => m.status === order.order_status)
    : -1;
  const activeIdx = currentStatusIndex !== -1 ? currentStatusIndex : 1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-stone-100 text-stone-800 text-xs font-bold uppercase tracking-wider">
          <Truck className="w-3.5 h-3.5 text-[#996515]" />
          <span>Real-Time Armoured Logistics Tracking</span>
        </div>
        <h1 className="font-serif-luxury text-3xl font-bold text-stone-900">
          Track Your Jewellery Order
        </h1>
        <p className="text-xs text-stone-600">
          Enter your Aashapura order number to inspect crafting progress, hallmarking audits, and delivery tracking.
        </p>
      </div>

      {/* Search Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchTracking();
        }}
        className="max-w-md mx-auto relative"
      >
        <input
          type="text"
          placeholder="e.g. AJ-1A2B3C4D"
          value={orderNumberInput}
          onChange={(e) => setOrderNumberInput(e.target.value)}
          className="w-full pl-10 pr-28 py-3 bg-white border border-stone-200 rounded-2xl text-xs sm:text-sm uppercase font-semibold focus:outline-none focus:ring-2 focus:ring-[#D4AF37] shadow-sm"
        />
        <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <button
          type="submit"
          disabled={loading}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 px-4 py-2 bg-stone-900 hover:bg-[#996515] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
        >
          {loading ? 'Tracking...' : 'Track'}
        </button>
      </form>

      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700 text-center max-w-md mx-auto">
          {error}
        </div>
      )}

      {/* Tracking Details View */}
      {order && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-lg space-y-8 animate-in fade-in">
          {/* Header Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
            <div>
              <span className="text-xs font-bold text-[#996515] uppercase tracking-wider block">
                Order #{order.order_number}
              </span>
              <h3 className="font-serif-luxury text-xl font-bold text-stone-900 mt-0.5">
                Current Status: {order.status_display}
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Courier: <b>{order.courier_partner}</b> • AWB: <b>{order.tracking_number || 'Generated on dispatch'}</b>
              </p>
            </div>

            <a
              href={`http://127.0.0.1:8000/api/orders/${order.order_number}/invoice/`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-[#996515] text-white text-xs font-bold flex items-center gap-1.5 transition-colors self-start sm:self-auto cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Download Invoice</span>
            </a>
          </div>

          {/* Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
            {milestones.map((step, index) => {
              const isCompleted = index <= activeIdx;
              const isCurrent = index === activeIdx;

              return (
                <div key={step.status} className="flex flex-col items-center space-y-1.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-xs ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-100 text-stone-400 border border-stone-200'
                    } ${isCurrent ? 'ring-4 ring-emerald-200' : ''}`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : index + 1}
                  </div>
                  <span
                    className={`text-[10px] font-semibold leading-tight ${
                      isCompleted ? 'text-stone-900' : 'text-stone-400'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Milestone Event Logs */}
          <div className="space-y-4 pt-4 border-t border-stone-100">
            <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wide">
              Detailed Journey Timeline
            </h4>
            <div className="space-y-3">
              {order.tracking_logs?.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start gap-3 p-3.5 bg-stone-50 rounded-2xl border border-stone-200/80 text-xs"
                >
                  <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-stone-900">{log.title}</h5>
                      <span className="text-[10px] text-stone-400">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    {log.description && (
                      <p className="text-stone-600 text-[11px] mt-0.5">{log.description}</p>
                    )}
                    <span className="text-[10px] text-stone-400 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" /> {log.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
