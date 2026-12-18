import React, { useState, useEffect } from 'react';
import api from '../api/client';
import ProductCard from '../components/ProductCard';
import DynamicPriceBreakdownModal from '../components/DynamicPriceBreakdownModal';
import {
  Gift,
  Sparkles,
  Heart,
  Copy,
  Check,
  Send,
  User,
  Calendar,
  DollarSign,
} from 'lucide-react';

export default function GiftAdvisorPage() {
  const [occasion, setOccasion] = useState('Wedding');
  const [recipient, setRecipient] = useState('Wife');
  const [budget, setBudget] = useState(50000);
  const [loading, setLoading] = useState(false);
  const [advisorData, setAdvisorData] = useState(null);
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);
  const [copied, setCopied] = useState(false);

  const occasions = ['Wedding', 'Anniversary', 'Birthday', 'Festive', 'Valentine'];
  const recipients = ['Wife', 'Mother', 'Sister', 'Daughter', 'Husband', 'Friend', 'Self'];
  const budgets = [25000, 50000, 75000, 100000, 150000];

  const fetchGiftRecommendations = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/gift-advisor/', {
        occasion,
        recipient,
        budget,
      });
      setAdvisorData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGiftRecommendations();
  }, [occasion, recipient, budget]);

  const handleCopyNote = () => {
    if (advisorData?.suggested_card_message) {
      navigator.clipboard.writeText(advisorData.suggested_card_message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold uppercase tracking-wider">
          <Gift className="w-3.5 h-3.5 text-emerald-600" />
          <span>Intelligent Occasion & Gift Matcher</span>
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
          AI Jewellery Gift Advisor
        </h1>
        <p className="text-xs text-stone-600 leading-relaxed">
          Select the celebration, recipient, and budget. Our AI matches meaningful gold & diamond treasures and drafts a heartfelt personalized greeting card message.
        </p>
      </div>

      {/* Selector Wizard Controls */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md max-w-3xl mx-auto space-y-6">
        {/* Recipient */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
            Who are you gifting this to?
          </label>
          <div className="flex flex-wrap gap-2">
            {recipients.map((r) => (
              <button
                key={r}
                onClick={() => setRecipient(r)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  recipient === r
                    ? 'bg-stone-900 text-[#D4AF37] shadow-sm ring-2 ring-[#D4AF37]/40'
                    : 'bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Occasion */}
        <div className="space-y-2 pt-2 border-t border-stone-100">
          <label className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
            What is the celebration?
          </label>
          <div className="flex flex-wrap gap-2">
            {occasions.map((o) => (
              <button
                key={o}
                onClick={() => setOccasion(o)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  occasion === o
                    ? 'bg-[#0B1120] text-white shadow-sm ring-2 ring-[#D4AF37]/40'
                    : 'bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-700'
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </div>

        {/* Budget */}
        <div className="space-y-2 pt-2 border-t border-stone-100">
          <label className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
            Target Gift Budget
          </label>
          <div className="flex flex-wrap gap-2">
            {budgets.map((b) => (
              <button
                key={b}
                onClick={() => setBudget(b)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  budget === b
                    ? 'bg-[#FAF5E6] text-[#996515] border-2 border-[#D4AF37] shadow-xs'
                    : 'bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-700'
                }`}
              >
                ₹{b.toLocaleString('en-IN')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Suggested Personalized Gift Note */}
      {advisorData?.suggested_card_message && (
        <div className="max-w-3xl mx-auto p-5 rounded-2xl bg-gradient-to-r from-[#FAF5E6] via-white to-stone-50 border border-[#D4AF37]/50 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#996515] uppercase tracking-wider block">
              Suggested Handwritten Card Message:
            </span>
            <p className="text-xs text-stone-800 italic font-serif-luxury">
              "{advisorData.suggested_card_message}"
            </p>
          </div>
          <button
            onClick={handleCopyNote}
            className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-[#996515] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Note'}</span>
          </button>
        </div>
      )}

      {/* Gift Recommendations Grid */}
      {loading ? (
        <div className="py-20 text-center space-y-3">
          <Sparkles className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto" />
          <p className="text-xs font-semibold text-stone-600">
            AI curating the most cherished gift recommendations...
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advisorData?.products?.map((product) => (
            <div key={product.id} className="flex flex-col">
              <ProductCard
                product={product}
                onOpenBreakdown={(p) => setSelectedProductForModal(p)}
              />
              {product.gift_rationale && (
                <div className="mt-2 p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-[11px] text-emerald-900 leading-tight">
                  <span className="font-bold block text-[10px] text-emerald-800 uppercase tracking-wide mb-0.5">
                    🎁 Gift Fit:
                  </span>
                  {product.gift_rationale}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Breakdown Modal */}
      {selectedProductForModal && (
        <DynamicPriceBreakdownModal
          product={selectedProductForModal}
          onClose={() => setSelectedProductForModal(null)}
        />
      )}
    </div>
  );
}
