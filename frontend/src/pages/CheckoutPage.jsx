import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/client';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import { useAuth } from '../context/AuthContext';
import {
  ShieldCheck,
  Lock,
  CreditCard,
  QrCode,
  Building2,
  Calendar,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Truck,
  Sparkles,
} from 'lucide-react';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, coupon, subtotal, discountAmount, finalTotal, clearCart } = useCart();
  const { formatPrice } = useCurrency();
  const { user } = useAuth();

  // Address form state
  const [formData, setFormData] = useState({
    customer_name: user?.first_name ? `${user.first_name} ${user.last_name}` : 'Priya Sharma',
    customer_email: user?.email || 'priya.sharma@example.com',
    customer_phone: user?.phone || '+91 98200 12345',
    house_flat: 'Flat 402, Sea Green Heights',
    street: 'Worli Sea Face Road',
    landmark: 'Opposite Coast Guard HQ',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    pin_code: '400018',
  });

  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiApp, setUpiApp] = useState('GPay');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      // 1. Create order on backend with frozen price snapshot
      const createOrderRes = await api.post('/orders/create/', {
        ...formData,
        cart_id: cart.id,
        coupon_code: coupon ? coupon.code : '',
        payment_method: paymentMethod,
      });

      const createdOrder = createOrderRes.data.order;

      // 2. Perform payment verification
      const verifyRes = await api.post('/payments/verify/', {
        order_number: createdOrder.order_number,
        payment_method: paymentMethod,
        transaction_id: `TXN_AJ_${Date.now().toString().slice(-8)}`,
      });

      // 3. Clear cart and redirect to order success page
      await clearCart();
      navigate(`/order-success/${createdOrder.order_number}`);
    } catch (err) {
      console.error('Order checkout failed:', err);
      setErrorMsg(
        err.response?.data?.error || 'Failed to place order. Please review your details and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold font-serif-luxury text-stone-900">
          No items found to checkout
        </h2>
        <Link to="/products" className="text-xs text-[#996515] underline">
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <div>
          <h1 className="font-serif-luxury text-3xl font-bold text-stone-900">
            Secure Insured Checkout
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Complete your shipping address and encrypted online payment.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit SSL Encrypted</span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2 text-xs text-rose-800">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 Cols: Shipping Details & Payment Gateway */}
        <div className="lg:col-span-2 space-y-8">
          {/* Step 1: Customer Contact & Shipping Address */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
            <h3 className="font-serif-luxury text-lg font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs">
                1
              </span>
              <span>Delivery Address & Recipient Details</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  Recipient Full Name *
                </label>
                <input
                  type="text"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  Mobile Number (For OTP Delivery) *
                </label>
                <input
                  type="text"
                  name="customer_phone"
                  value={formData.customer_phone}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  Email Address (For Digital GST Invoice) *
                </label>
                <input
                  type="email"
                  name="customer_email"
                  value={formData.customer_email}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  House / Flat / Building No. *
                </label>
                <input
                  type="text"
                  name="house_flat"
                  value={formData.house_flat}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  Street / Area / Road *
                </label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  PIN Code *
                </label>
                <input
                  type="text"
                  name="pin_code"
                  value={formData.pin_code}
                  onChange={handleChange}
                  required
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 uppercase tracking-wide block mb-1">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  readOnly
                  className="w-full px-3.5 py-2.5 bg-stone-100 border border-stone-200 rounded-xl text-stone-600"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Payment Gateway Selection */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-6">
            <h3 className="font-serif-luxury text-lg font-bold text-stone-900 flex items-center gap-2 border-b border-stone-100 pb-3">
              <span className="w-6 h-6 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs">
                2
              </span>
              <span>Select Payment Method (Encrypted Gateway)</span>
            </h3>

            {/* Methods Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { id: 'UPI', label: 'UPI / QR', icon: QrCode, desc: 'Google Pay, PhonePe, Paytm' },
                { id: 'CARD', label: 'Cards', icon: CreditCard, desc: 'Visa, Master, RuPay' },
                { id: 'NETBANKING', label: 'Net Banking', icon: Building2, desc: 'All Indian Banks' },
                { id: 'EMI', label: 'Festive EMI', icon: Calendar, desc: '0% Interest Plans' },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      paymentMethod === m.id
                        ? 'bg-[#FAF5E6] border-2 border-[#D4AF37] text-[#996515] shadow-xs'
                        : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
                    }`}
                  >
                    <Icon className="w-5 h-5 mb-1.5" />
                    <p className="text-xs font-bold">{m.label}</p>
                    <p className="text-[10px] text-stone-500">{m.desc}</p>
                  </button>
                );
              })}
            </div>

            {/* Sub-view for UPI */}
            {paymentMethod === 'UPI' && (
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
                <span className="text-xs font-bold text-stone-800 uppercase tracking-wide block">
                  Select Instant UPI App:
                </span>
                <div className="flex gap-2">
                  {['GPay', 'PhonePe', 'Paytm', 'Scan QR Code'].map((app) => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setUpiApp(app)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        upiApp === app
                          ? 'bg-[#0B1120] text-white shadow-xs'
                          : 'bg-white border border-stone-200 text-stone-700'
                      }`}
                    >
                      {app}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-stone-500">
                  Instant authorization via secure UPI pin. Zero convenience fee applied.
                </p>
              </div>
            )}

            {/* Sub-view for Cards */}
            {paymentMethod === 'CARD' && (
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label className="font-semibold text-stone-700 block mb-1">Card Number</label>
                    <input
                      type="text"
                      placeholder="4111 •••• •••• 1111"
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">Valid Thru</label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-stone-700 block mb-1">CVV</label>
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="•••"
                      className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Order Summary & Pay Button */}
        <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-md space-y-6 sticky top-28">
          <h3 className="font-serif-luxury text-lg font-bold text-stone-900 border-b border-stone-100 pb-3">
            Order Review
          </h3>

          {/* Line items thumbnail list */}
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {cart.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 text-xs">
                <img
                  src={item.product?.primary_image}
                  alt=""
                  className="w-12 h-12 object-cover rounded-lg border border-stone-200 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-stone-900 truncate">{item.product?.name}</p>
                  <p className="text-[11px] text-stone-500">
                    Qty: {item.quantity} • {item.selected_purity} ({item.product?.gold_weight}g)
                  </p>
                </div>
                <span className="font-bold text-stone-900">{formatPrice(item.total_price)}</span>
              </div>
            ))}
          </div>

          {/* Price Snapshot Protection Alert */}
          <div className="p-3 bg-[#FAF5E6] rounded-xl border border-[#D4AF37]/30 text-[11px] text-stone-800 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
            <p>
              <b>Price Snapshot:</b> Today's live gold rate has been locked in for this order. It will not fluctuate after purchase.
            </p>
          </div>

          {/* Pricing Summary */}
          <div className="space-y-2 text-xs text-stone-600 pt-2 border-t border-stone-100">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold text-stone-900">{formatPrice(subtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-emerald-700 font-semibold">
                <span>Coupon ({coupon?.code}):</span>
                <span>- {formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Insured Armed Transit:</span>
              <span className="text-emerald-700 font-semibold">FREE (Insured)</span>
            </div>

            <div className="flex justify-between pt-3 border-t border-stone-200 text-sm font-bold text-stone-950">
              <span>Grand Total:</span>
              <span className="text-lg font-serif-luxury text-[#996515]">
                {formatPrice(finalTotal)}
              </span>
            </div>
          </div>

          {/* Pay Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 rounded-2xl bg-stone-950 hover:bg-[#996515] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin text-[#D4AF37]" />
                <span>Authorizing Payment...</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 text-[#D4AF37]" />
                <span>Pay & Confirm Order</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
