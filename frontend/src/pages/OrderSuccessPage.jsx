import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import api from '../api/client';
import { useCurrency } from '../context/CurrencyContext';
import {
  CheckCircle2,
  Download,
  Truck,
  ShieldCheck,
  Package,
  Layers,
  Sparkles,
  ArrowRight,
  FileText,
} from 'lucide-react';

export default function OrderSuccessPage() {
  const { orderNumber } = useParams();
  const { formatPrice } = useCurrency();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fire celebratory gold & champagne confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#edd892', '#aa771c', '#0B1120', '#10B981'],
    });

    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${orderNumber}/`);
        setOrder(res.data);
      } catch (err) {
        console.error('Failed to fetch order:', err);
      } finally {
        setLoading(false);
      }
    };

    if (orderNumber) {
      fetchOrder();
    }
  }, [orderNumber]);

  const handleDownloadInvoice = () => {
    window.open(`http://127.0.0.1:8000/api/orders/${orderNumber}/invoice/`, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3">
        <Sparkles className="w-8 h-8 text-[#D4AF37] animate-spin" />
        <p className="text-xs font-semibold text-stone-600">Generating invoice and order ledger...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold font-serif-luxury text-stone-900">Order Not Found</h2>
        <Link to="/" className="text-xs text-[#996515] underline mt-2 inline-block">
          Return Home
        </Link>
      </div>
    );
  }

  const milestones = [
    { title: 'Placed', status: 'PLACED' },
    { title: 'Payment Confirmed', status: 'PAYMENT_CONFIRMED' },
    { title: 'Processing', status: 'PROCESSING' },
    { title: 'Packed', status: 'PACKED' },
    { title: 'Shipped', status: 'SHIPPED' },
    { title: 'Out for Delivery', status: 'OUT_FOR_DELIVERY' },
    { title: 'Delivered', status: 'DELIVERED' },
  ];

  const currentStatusIndex = milestones.findIndex((m) => m.status === order.order_status);
  const activeIdx = currentStatusIndex !== -1 ? currentStatusIndex : 1;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Top Banner */}
      <div className="text-center space-y-4 max-w-xl mx-auto">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
          Payment Successful & Order Confirmed!
        </h1>
        <p className="text-xs sm:text-sm text-stone-600">
          Thank you for trusting <b>Aashapura Jewellers</b>. Your order <b>#{order.order_number}</b> has been locked and transferred to our master vault craftsmen.
        </p>

        {/* Invoice Download Action Button */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleDownloadInvoice}
            className="px-6 py-3 rounded-full bg-stone-900 hover:bg-[#996515] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-md cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#D4AF37]" />
            <span>Download Official GST PDF Invoice</span>
          </button>
          <Link
            to={`/order-tracking?order=${order.order_number}`}
            className="px-6 py-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
          >
            <Truck className="w-4 h-4 text-stone-600" />
            <span>Track Delivery</span>
          </Link>
        </div>
      </div>

      {/* Visual Tracking Stepper */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <span className="text-xs font-bold text-stone-800 uppercase tracking-wider">
            Live Order Status
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-[#996515]">
            {order.status_display}
          </span>
        </div>

        {/* Stepper Steps */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 text-center">
          {milestones.map((step, index) => {
            const isCompleted = index <= activeIdx;
            const isCurrent = index === activeIdx;

            return (
              <div key={step.status} className="flex flex-col items-center space-y-2">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow-xs ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-stone-100 text-stone-400 border border-stone-200'
                  } ${isCurrent ? 'ring-4 ring-emerald-200 animate-pulse' : ''}`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : index + 1}
                </div>
                <span
                  className={`text-[11px] font-semibold leading-tight ${
                    isCompleted ? 'text-stone-900' : 'text-stone-400'
                  }`}
                >
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Itemized Order & Price Snapshot Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Items List */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
          <h3 className="font-serif-luxury text-lg font-bold text-stone-900 border-b border-stone-100 pb-3">
            Purchased Ornaments ({order.items?.length || 0})
          </h3>

          <div className="space-y-4">
            {order.items?.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-center justify-between gap-4 text-xs"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.product_image}
                    alt=""
                    className="w-16 h-16 object-cover rounded-xl border border-stone-200 shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-stone-900 font-serif-luxury">{item.product_name}</h4>
                    <p className="text-stone-500 text-[11px]">
                      SKU: {item.product_sku} • Qty: {item.quantity} • Size: {item.size}
                    </p>
                    <p className="text-amber-800 font-semibold text-[11px] mt-0.5">
                      Snapshot: {item.gold_purity} ({item.gold_weight}g) @ ₹{Number(item.gold_rate_snapshot).toLocaleString('en-IN')}/g
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-bold text-sm text-stone-950 font-serif-luxury block">
                    {formatPrice(item.total_price)}
                  </span>
                  <span className="text-[10px] text-stone-500">Locked Snapshot</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shipping & Payment Summary */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-6">
          <h3 className="font-serif-luxury text-base font-bold text-stone-900 border-b border-stone-100 pb-2">
            Delivery & Invoice Summary
          </h3>

          <div className="space-y-2 text-xs text-stone-600">
            <p className="font-bold text-stone-800 uppercase tracking-wide">Delivering To:</p>
            <p className="font-semibold text-stone-900">{order.customer_name}</p>
            <p>{order.house_flat}, {order.street}</p>
            <p>{order.city}, {order.state} - {order.pin_code}</p>
            <p>Phone: {order.customer_phone}</p>
          </div>

          <div className="pt-3 border-t border-stone-100 space-y-2 text-xs text-stone-600">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold text-stone-900">{formatPrice(order.subtotal)}</span>
            </div>
            {order.discount_amount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Coupon ({order.coupon_code}):</span>
                <span>- {formatPrice(order.discount_amount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>GST (3%):</span>
              <span className="font-semibold text-stone-900">{formatPrice(order.tax_amount)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-bold text-stone-950">
              <span>Total Paid:</span>
              <span className="text-[#996515] font-serif-luxury">{formatPrice(order.total_amount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
