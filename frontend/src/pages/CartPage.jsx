import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import {
  ShoppingBag,
  Trash2,
  Tag,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Check,
  X,
} from 'lucide-react';

export default function CartPage() {
  const navigate = useNavigate();
  const {
    cart,
    updateQuantity,
    removeFromCart,
    coupon,
    couponError,
    applyCoupon,
    removeCoupon,
    subtotal,
    discountAmount,
    finalTotal,
  } = useCart();
  const { formatPrice } = useCurrency();

  const [couponInput, setCouponInput] = useState('');
  const [couponSubmitting, setCouponSubmitting] = useState(false);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCouponSubmitting(true);
    await applyCoupon(couponInput.trim().toUpperCase());
    setCouponSubmitting(false);
  };

  const sampleCoupons = ['DIWALI10', 'WELCOME500', 'AKSHAY15', 'GOLD2026'];

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="font-serif-luxury text-2xl font-bold text-stone-900">
          Your Jewellery Bag is Empty
        </h2>
        <p className="text-xs text-stone-500 max-w-sm mx-auto">
          Explore our hallmark gold and diamond collections to add exquisite heirloom pieces.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-stone-900 hover:bg-[#996515] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
        >
          <span>Discover Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <h1 className="font-serif-luxury text-3xl font-bold text-stone-900">Shopping Bag</h1>
        <p className="text-xs text-stone-500 mt-1">
          Review your selected hallmarked ornaments before secure insured dispatch.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 Cols: Cart Line Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.product?.primary_image}
                  alt={item.product?.name}
                  className="w-20 h-20 object-cover rounded-xl border border-stone-200 shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#FAF5E6] text-[#996515]">
                      {item.selected_purity} Hallmark
                    </span>
                    <span className="text-[11px] text-stone-500">{item.product?.gold_weight}g</span>
                  </div>
                  <Link
                    to={`/products/${item.product?.id}`}
                    className="font-serif-luxury font-bold text-sm text-stone-900 hover:text-[#996515] transition-colors line-clamp-1"
                  >
                    {item.product?.name}
                  </Link>
                  <p className="text-xs text-stone-500 mt-0.5">Size: {item.size}</p>
                  {item.custom_engraving && (
                    <p className="text-[11px] text-amber-700 italic mt-0.5">
                      Engraved: "{item.custom_engraving}"
                    </p>
                  )}
                  <p className="text-xs font-semibold text-stone-800 mt-1 sm:hidden">
                    {formatPrice(item.total_price)}
                  </p>
                </div>
              </div>

              {/* Quantity Controls & Line Total */}
              <div className="flex items-center justify-between w-full sm:w-auto gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                {/* Quantity */}
                <div className="flex items-center border border-stone-300 rounded-xl bg-stone-50">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="px-2.5 py-1 text-xs font-bold text-stone-600 hover:text-stone-900 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-2.5 text-xs font-bold text-stone-900">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2.5 py-1 text-xs font-bold text-stone-600 hover:text-stone-900 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <div className="hidden sm:block text-right min-w-[6rem]">
                  <span className="text-base font-bold text-stone-950 font-serif-luxury">
                    {formatPrice(item.total_price)}
                  </span>
                  <span className="block text-[10px] text-stone-400">
                    ({formatPrice(item.unit_price)} each)
                  </span>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Remove from bag"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Trust Guarantees */}
          <div className="p-4 rounded-2xl bg-stone-100/70 border border-stone-200/80 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600">
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              100% Certified Hallmark Protection
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Truck className="w-4 h-4 text-[#D4AF37]" />
              Free Armed Insured Transit
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <RotateCcw className="w-4 h-4 text-[#D4AF37]" />
              15-Day Easy Exchange Policy
            </span>
          </div>
        </div>

        {/* Right Col: Order Summary & Coupon */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-md space-y-6 sticky top-28">
          <h3 className="font-serif-luxury text-lg font-bold text-stone-900 border-b border-stone-100 pb-3">
            Price & Tax Summary
          </h3>

          {/* Coupon Code Section */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-700 uppercase tracking-wide block">
              Promotional Coupon
            </label>
            {coupon ? (
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between">
                <div>
                  <span className="font-bold text-xs text-emerald-900 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    {coupon.code} Applied
                  </span>
                  <span className="text-[11px] text-emerald-700 block">
                    Saving {formatPrice(coupon.discount_amount)}
                  </span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="p-1 text-emerald-700 hover:text-rose-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter code (e.g. DIWALI10)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs uppercase font-semibold focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
                <button
                  type="submit"
                  disabled={couponSubmitting}
                  className="px-4 py-2 bg-stone-900 hover:bg-[#996515] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}

            {couponError && (
              <p className="text-xs text-rose-600 font-medium">{couponError}</p>
            )}

            {/* Quick sample pills */}
            <div className="pt-1 flex flex-wrap gap-1.5 text-[10px]">
              {sampleCoupons.map((code) => (
                <button
                  key={code}
                  onClick={() => {
                    setCouponInput(code);
                    applyCoupon(code);
                  }}
                  className="px-2 py-0.5 rounded-md bg-stone-100 hover:bg-[#FAF5E6] hover:text-[#996515] text-stone-600 font-medium cursor-pointer"
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* Financial Breakdown */}
          <div className="space-y-2.5 text-xs text-stone-600 pt-3 border-t border-stone-100">
            <div className="flex justify-between">
              <span>Bag Subtotal (Gold + Making + GST):</span>
              <span className="font-semibold text-stone-900">{formatPrice(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Coupon Discount ({coupon?.code}):</span>
                <span>- {formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Insured Luxury Packaging & Shipping:</span>
              <span className="text-emerald-700 font-semibold">FREE (Complimentary)</span>
            </div>

            <div className="flex justify-between pt-3 border-t border-stone-200 text-sm font-bold text-stone-950">
              <span>Total Payable:</span>
              <span className="text-lg font-serif-luxury text-[#996515]">
                {formatPrice(finalTotal)}
              </span>
            </div>
          </div>

          {/* Checkout CTA */}
          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-3.5 px-6 rounded-2xl bg-stone-950 hover:bg-[#996515] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
          >
            <span>Proceed to Secure Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
