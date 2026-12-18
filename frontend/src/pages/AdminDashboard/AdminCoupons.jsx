import React, { useState, useEffect } from 'react';
import api from '../../api/client';
import { useCurrency } from '../../context/CurrencyContext';
import { Tag, Plus, CheckCircle2, Clock, X } from 'lucide-react';

export default function AdminCoupons() {
  const { formatPrice } = useCurrency();
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  const [newCoupon, setNewCoupon] = useState({
    code: '',
    discount_type: 'PERCENT',
    discount_value: '10.00',
    min_order_amount: '25000.00',
    valid_until: '2027-12-31T23:59:59Z',
    description: '',
  });

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const res = await api.get('/coupons/');
      setCoupons(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      await api.post('/coupons/', {
        ...newCoupon,
        code: newCoupon.code.trim().toUpperCase(),
      });
      setShowAdd(false);
      fetchCoupons();
    } catch (err) {
      console.error(err);
      alert('Failed to create coupon.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif-luxury text-2xl font-bold text-stone-900 tracking-tight">
            Promotional Coupons & Festive Offers
          </h1>
          <p className="text-xs text-stone-500 mt-0.5">
            Create and monitor festival discount codes for wedding seasons and special celebrations.
          </p>
        </div>

        <button
          onClick={() => setShowAdd(true)}
          className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-amber-700 text-white font-semibold text-xs flex items-center gap-2 shadow-xs cursor-pointer self-start sm:self-auto transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Coupon Code</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {coupons.map((c) => (
          <div
            key={c.id}
            className="p-5 rounded-2xl bg-white border border-stone-200/90 shadow-2xs space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-bold text-amber-800 tracking-wider px-2.5 py-1 bg-amber-50 rounded-lg border border-amber-200">
                {c.code}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                Active
              </span>
            </div>

            <div>
              <p className="text-lg font-bold font-serif-luxury text-stone-900">
                {c.discount_type === 'PERCENT' ? `${c.discount_value}% Discount` : `Flat ₹${c.discount_value} Off`}
              </p>
              <p className="text-xs text-stone-500 mt-0.5">{c.description || 'Valid on all jewellery'}</p>
            </div>

            <div className="pt-3 border-t border-stone-100 text-[11px] text-stone-500 flex justify-between">
              <span>Min Order: ₹{Number(c.min_order_amount).toLocaleString('en-IN')}</span>
              <span>Used: <b>{c.times_used}</b></span>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/40 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white text-stone-900 rounded-2xl max-w-md w-full border border-stone-200 shadow-xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-serif-luxury text-base font-bold text-stone-900">
                Create Festive Promo Code
              </h3>
              <button onClick={() => setShowAdd(false)} className="p-1 rounded-full text-stone-400 hover:text-stone-600 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  Coupon Code *
                </label>
                <input
                  type="text"
                  placeholder="e.g. WEDDING2026"
                  required
                  value={newCoupon.code}
                  onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 uppercase focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    Discount Type
                  </label>
                  <select
                    value={newCoupon.discount_type}
                    onChange={(e) => setNewCoupon({ ...newCoupon, discount_type: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500 font-medium"
                  >
                    <option value="PERCENT">Percentage (%)</option>
                    <option value="FLAT">Flat Amount (₹)</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-stone-700 block mb-1">
                    Value *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newCoupon.discount_value}
                    onChange={(e) => setNewCoupon({ ...newCoupon, discount_value: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  Min Order Amount (INR ₹)
                </label>
                <input
                  type="number"
                  step="100"
                  required
                  value={newCoupon.min_order_amount}
                  onChange={(e) => setNewCoupon({ ...newCoupon, min_order_amount: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div>
                <label className="font-semibold text-stone-700 block mb-1">
                  Description
                </label>
                <input
                  type="text"
                  placeholder="e.g. 10% off for wedding season"
                  value={newCoupon.description}
                  onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl text-stone-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setShowAdd(false)}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-stone-900 hover:bg-amber-700 text-white font-semibold rounded-xl cursor-pointer"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
