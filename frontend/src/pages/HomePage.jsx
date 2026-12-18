import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useGoldRate } from '../context/GoldRateContext';
import { useCurrency } from '../context/CurrencyContext';
import ProductCard from '../components/ProductCard';
import DynamicPriceBreakdownModal from '../components/DynamicPriceBreakdownModal';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Award,
  Crown,
  Wand2,
  ChevronRight,
  CheckCircle2,
  Calculator,
  Coins,
  Truck,
  RotateCcw,
  Gem,
  MessageCircle,
} from 'lucide-react';

export default function HomePage({ onOpenVisualSearch }) {
  const navigate = useNavigate();
  const { rates } = useGoldRate();
  const { formatPrice } = useCurrency();

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);
  const [activeTab, setActiveTab] = useState('featured');

  // Simple, Interactive Live Price Calculator State
  const [calcPurity, setCalcPurity] = useState('22K');
  const [calcWeight, setCalcWeight] = useState(10);
  const [calcMakingPercent, setCalcMakingPercent] = useState(12);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const prodRes = await api.get('/products/');
        const allProds = prodRes.data || [];
        setFeaturedProducts(allProds.filter((p) => p.is_featured).slice(0, 4));
        setTrendingProducts(allProds.filter((p) => p.is_trending).slice(0, 4));
      } catch (err) {
        console.error('Failed to load home products:', err);
      }
    };
    fetchHomeData();
  }, []);

  // Real-time Calculator Math based on active live bullion rates
  const activeRatePerGram = rates[calcPurity] || (calcPurity === '24K' ? 15420 : calcPurity === '22K' ? 14135 : 11565);
  const calculatedGoldCost = calcWeight * activeRatePerGram;
  const calculatedMakingCost = (calculatedGoldCost * calcMakingPercent) / 100;
  const calculatedGst = (calculatedGoldCost + calculatedMakingCost) * 0.03;
  const calculatedTotal = calculatedGoldCost + calculatedMakingCost + calculatedGst;

  // Clean, User-Friendly Circular Categories
  const categories = [
    { name: 'Rings', slug: 'rings', img: '/products/mayura_peacock_ring.jpg' },
    { name: 'Necklaces', slug: 'necklaces', img: '/products/chandra_haar_necklace.jpg' },
    { name: 'Bangles & Kadas', slug: 'bangles', img: '/products/aura_filigree_kada.jpg' },
    { name: 'Earrings', slug: 'earrings', img: '/products/mayura_gold_jhumkas.jpg' },
    { name: 'Mangalsutras', slug: 'mangalsutra', img: '/products/soubhagya_wati_mangalsutra.jpg' },
    { name: '24K Gold Coins', slug: 'coins', img: '/products/mahalakshmi_gold_coin.jpg' },
    { name: 'Bridal Sets', slug: 'bridal-jewellery', img: '/products/rajputana_bridal_choker.jpg' },
    { name: "Men's Gold", slug: 'mens-jewellery', img: '/products/maharaja_signet_ring.jpg' },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 pb-16 bg-[#FAFAF9]">
      {/* 1. Clean, Bright Luxury Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#FFFDF9] via-[#FAF7F2] to-[#F5EFEB] border border-stone-200/80 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF5E6] text-[#832729] text-xs font-bold uppercase tracking-wider border border-amber-300/60">
                <Crown className="w-3.5 h-3.5 text-[#832729]" />
                <span>Certified 916 BIS Hallmark • 100% Purity</span>
              </div>

              <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 leading-[1.15]">
                Timeless 22KT Pure Gold & 24KT Bullion Jewellery
              </h1>

              <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-xl">
                Explore handpicked bridal trousseaus, dailywear rings, and 24K pure bullion coins. All ornaments update dynamically with today's live bullion market rates.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/products"
                  className="px-6 py-3 rounded-xl bg-[#832729] hover:bg-[#681C23] text-white font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span>Explore Jewellery</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="#calculator"
                  className="px-5 py-3 rounded-xl bg-white hover:bg-stone-50 text-stone-800 border border-stone-300 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Check Gold Rates
                </a>
              </div>

              {/* Quick Trust Strip */}
              <div className="pt-4 flex flex-wrap items-center gap-4 text-xs text-stone-500 font-medium">
                <span className="flex items-center gap-1.5 text-stone-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Transparent Billing
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-stone-700">
                  <ShieldCheck className="w-4 h-4 text-[#832729]" /> Lifetime Exchange
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5 text-stone-700">
                  <Truck className="w-4 h-4 text-stone-700" /> Free Insured Shipping
                </span>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-72 h-72 sm:w-88 sm:h-88 rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-white">
                <img
                  src="/products/devi_lakshmi_necklace.jpg"
                  alt="Aashapura Royal Jewellery"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-xs p-3 rounded-xl shadow-md border border-stone-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-stone-900">Live 22K Hallmark Rate</p>
                    <p className="text-xs text-[#832729] font-bold">
                      ₹{(rates['22K'] || 14135).toLocaleString('en-IN')} / gram
                    </p>
                  </div>
                  <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    Official IBJA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category (Clean Circular Pills) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-6">
          <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
            Shop by Category
          </h2>
          <p className="text-xs text-stone-500 mt-1">Select a category to browse designs</p>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-6 text-center">
          {categories.map((cat, idx) => (
            <Link
              key={idx}
              to={`/products?category=${cat.slug}`}
              className="group flex flex-col items-center space-y-2 cursor-pointer"
            >
              <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full overflow-hidden border-2 border-stone-200 group-hover:border-[#832729] transition-all p-1 bg-white shadow-2xs group-hover:shadow-md">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover rounded-full group-hover:scale-108 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <span className="text-xs font-semibold text-stone-800 group-hover:text-[#832729] transition-colors leading-tight">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured & Best Seller Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6 pb-3 border-b border-stone-200">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('featured')}
              className={`pb-2 text-sm sm:text-base font-bold transition-all cursor-pointer ${
                activeTab === 'featured'
                  ? 'text-[#832729] border-b-2 border-[#832729]'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Best Sellers
            </button>
            <span className="text-stone-300 pb-2">|</span>
            <button
              onClick={() => setActiveTab('trending')}
              className={`pb-2 text-sm sm:text-base font-bold transition-all cursor-pointer ${
                activeTab === 'trending'
                  ? 'text-[#832729] border-b-2 border-[#832729]'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              Trending Now
            </button>
          </div>

          <Link
            to="/products"
            className="text-xs font-bold text-[#832729] hover:underline flex items-center gap-0.5"
          >
            <span>View All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(activeTab === 'featured' ? featuredProducts : trendingProducts).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onOpenBreakdown={(prod) => setSelectedProductForModal(prod)}
            />
          ))}
        </div>
      </section>

      {/* 4. Simple, Interactive Live Price Calculator Card */}
      <section id="calculator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[#832729] text-xs font-bold">
                <Calculator className="w-3.5 h-3.5" />
                <span>Live Gold Calculator</span>
              </div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-900">
                Calculate Jewellery Price in Real Time
              </h2>
              <p className="text-xs sm:text-sm text-stone-500">
                Transparent billing formula: Gold Value + Making Charges + 3% GST. Zero hidden costs.
              </p>
            </div>

            {/* Calculator Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {/* Purity Selection */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1.5">Gold Purity</label>
                <select
                  value={calcPurity}
                  onChange={(e) => setCalcPurity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#832729]"
                >
                  <option value="22K">22K Gold (916 BIS Hallmark)</option>
                  <option value="24K">24K Gold (999 Pure Bullion)</option>
                  <option value="18K">18K Gold (750 Hallmarked)</option>
                </select>
              </div>

              {/* Weight in Grams with Quick Preset Buttons */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1.5">
                  Weight ({calcWeight} Grams)
                </label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  step="0.5"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(Math.max(0.5, parseFloat(e.target.value) || 1))}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs font-bold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#832729]"
                />
                <div className="flex gap-1.5 mt-2">
                  {[5, 10, 20, 50].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setCalcWeight(w)}
                      className={`flex-1 py-1 rounded-md text-[10px] font-bold border transition-all cursor-pointer ${
                        calcWeight === w
                          ? 'bg-[#832729] text-white border-[#832729]'
                          : 'bg-stone-100 text-stone-700 border-stone-200 hover:bg-stone-200'
                      }`}
                    >
                      {w}g
                    </button>
                  ))}
                </div>
              </div>

              {/* Making Charges */}
              <div>
                <label className="text-xs font-bold text-stone-700 block mb-1.5">Making Charges</label>
                <select
                  value={calcMakingPercent}
                  onChange={(e) => setCalcMakingPercent(parseInt(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs font-semibold text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#832729]"
                >
                  <option value="0">0% (24K Gold Coins)</option>
                  <option value="8">8% (Plain Gold Chains)</option>
                  <option value="12">12% (Traditional Jewellery)</option>
                  <option value="16">16% (Intricate Bridal Sets)</option>
                </select>
              </div>
            </div>

            {/* Calculated Results Box */}
            <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-stone-200 space-y-2.5">
              <div className="flex justify-between text-xs text-stone-600">
                <span>Gold Rate: ₹{activeRatePerGram.toLocaleString('en-IN')}/g × {calcWeight}g</span>
                <span className="font-semibold text-stone-900">{formatPrice(calculatedGoldCost)}</span>
              </div>
              <div className="flex justify-between text-xs text-stone-600">
                <span>Making Charges ({calcMakingPercent}%)</span>
                <span className="font-semibold text-stone-900">{formatPrice(calculatedMakingCost)}</span>
              </div>
              <div className="flex justify-between text-xs text-stone-600">
                <span>Statutory GST (3%)</span>
                <span className="font-semibold text-stone-900">{formatPrice(calculatedGst)}</span>
              </div>
              <div className="border-t border-stone-200 pt-3 flex justify-between items-baseline">
                <span className="font-bold text-stone-900 text-sm">Estimated Total Price:</span>
                <span className="text-xl sm:text-2xl font-bold text-[#832729] font-serif-luxury">
                  {formatPrice(calculatedTotal)}
                </span>
              </div>
            </div>

            <div className="text-center pt-2">
              <Link
                to={`/products?category=rings`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#832729] hover:underline"
              >
                <span>Browse ready-to-ship jewellery with these specifications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Shop by Price / Budget Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-2xs">
          <h2 className="font-serif-luxury text-xl font-bold text-stone-900 mb-4 text-center">
            Shop by Price Range
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-center">
            {[
              { label: 'Under ₹25,000', budget: 25000 },
              { label: '₹25k – ₹75k', budget: 75000 },
              { label: '₹75k – ₹1.5 Lakh', budget: 150000 },
              { label: '₹1.5L – ₹3 Lakh', budget: 300000 },
              { label: '₹3 Lakh+ Royal Bridal', budget: 500000 },
            ].map((p, idx) => (
              <button
                key={idx}
                onClick={() => navigate(`/budget-finder?max_budget=${p.budget}`)}
                className="p-3.5 rounded-xl border border-stone-200 hover:border-[#832729] hover:bg-[#FAF7F2] font-semibold text-xs text-stone-800 hover:text-[#832729] transition-all cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The Aashapura Promise (Trust Assurances) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-3.5 shadow-2xs">
            <div className="p-2.5 rounded-xl bg-amber-50 text-[#832729] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-xs text-stone-900">100% BIS 916 Hallmark</h3>
              <p className="text-[11px] text-stone-500 mt-0.5">Laser-engraved 6-digit HUID code</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-3.5 shadow-2xs">
            <div className="p-2.5 rounded-xl bg-amber-50 text-[#832729] shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-xs text-stone-900">Lifetime Exchange</h3>
              <p className="text-[11px] text-stone-500 mt-0.5">100% gold value at live market rates</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-3.5 shadow-2xs">
            <div className="p-2.5 rounded-xl bg-amber-50 text-[#832729] shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-xs text-stone-900">Free Insured Shipping</h3>
              <p className="text-[11px] text-stone-500 mt-0.5">Pan-India express delivery by BlueDart</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 flex items-start gap-3.5 shadow-2xs">
            <div className="p-2.5 rounded-xl bg-amber-50 text-[#832729] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-xs text-stone-900">Karatmeter Tested</h3>
              <p className="text-[11px] text-stone-500 mt-0.5">Strict non-destructive purity verification</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Need Help Choosing? WhatsApp Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <h3 className="font-serif-luxury text-lg font-bold text-stone-900">
              Need Help Selecting Jewellery?
            </h3>
            <p className="text-xs text-stone-500">
              Speak directly with our Master Goldsmiths for sizing, custom designs, or video call appointments.
            </p>
          </div>
          <a
            href="https://wa.me/919876543210?text=Namaste%20Aashapura%20Jewellers,%20I%20would%20like%20to%20enquire%20about%20jewellery."
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </section>

      {/* Dynamic Price Breakdown Modal */}
      {selectedProductForModal && (
        <DynamicPriceBreakdownModal
          product={selectedProductForModal}
          onClose={() => setSelectedProductForModal(null)}
        />
      )}
    </div>
  );
}
