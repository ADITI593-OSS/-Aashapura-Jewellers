import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client';
import ProductCard from '../components/ProductCard';
import DynamicPriceBreakdownModal from '../components/DynamicPriceBreakdownModal';
import {
  Sparkles,
  Wand2,
  Search,
  Sliders,
  DollarSign,
  CheckCircle,
  HelpCircle,
} from 'lucide-react';

export default function BudgetFinderPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [budgetSlider, setBudgetSlider] = useState(75000);
  const [loading, setLoading] = useState(false);
  const [searchResponse, setSearchResponse] = useState(null);
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);

  const budgetPills = [
    { label: 'Under ₹30,000', val: 30000 },
    { label: '₹50,000 Budget', val: 50000 },
    { label: '₹75,000 Budget', val: 75000 },
    { label: '₹1 Lakh Budget', val: 100000 },
    { label: '₹1.5 Lakhs+', val: 150000 },
    { label: '₹2.5 Lakhs Royal Bridal', val: 250000 },
  ];

  const handleSearch = async (nlpQuery, maxB) => {
    setLoading(true);
    try {
      const res = await api.post('/ai/budget-search/', {
        query: nlpQuery || '',
        max_budget: maxB || budgetSlider,
      });
      setSearchResponse(res.data);
    } catch (err) {
      console.error('Budget search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch(initialQuery, budgetSlider);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF5E6] text-[#996515] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-wider">
          <Wand2 className="w-3.5 h-3.5" />
          <span>Intelligent Budget-Driven Discovery</span>
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
          AI Jewellery Budget Finder
        </h1>
        <p className="text-xs text-stone-600 leading-relaxed">
          Tell us your budget or type in plain natural language (e.g. <i>"I have ₹80,000 for my sister's wedding"</i>). Our AI calculates dynamic gold rates to find your ideal match.
        </p>
      </div>

      {/* Control Box: NLP Input + Slider + Quick Pills */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-xl max-w-3xl mx-auto space-y-6">
        {/* NLP Query Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch(query, budgetSlider);
          }}
          className="relative"
        >
          <input
            type="text"
            placeholder="Type in your own words (e.g., 'Show me 22K gold necklace under ₹1 Lakh')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-11 pr-28 py-3.5 bg-stone-50 border border-stone-200 rounded-2xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:bg-white transition-all shadow-inner"
          />
          <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2 bg-stone-900 hover:bg-[#996515] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            {loading ? 'Searching...' : 'Find Matches'}
          </button>
        </form>

        {/* Quick Budget Pills */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
            Popular Budget Brackets:
          </span>
          <div className="flex flex-wrap gap-2">
            {budgetPills.map((pill, i) => (
              <button
                key={i}
                onClick={() => {
                  setBudgetSlider(pill.val);
                  handleSearch(query, pill.val);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  budgetSlider === pill.val
                    ? 'bg-[#0B1120] text-[#D4AF37] shadow-sm'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200/70'
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Budget Slider */}
        <div className="space-y-2 pt-2 border-t border-stone-100">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-stone-700">Adjust Exact Maximum Budget:</span>
            <span className="text-base text-[#996515] font-serif-luxury font-bold">
              ₹{budgetSlider.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min="20000"
            max="300000"
            step="5000"
            value={budgetSlider}
            onChange={(e) => setBudgetSlider(Number(e.target.value))}
            onMouseUp={() => handleSearch(query, budgetSlider)}
            onTouchEnd={() => handleSearch(query, budgetSlider)}
            className="w-full accent-[#996515] cursor-pointer"
          />
        </div>
      </div>

      {/* Results Header / Summary */}
      {searchResponse && (
        <div className="p-4 rounded-2xl bg-[#FAF5E6] border border-[#D4AF37]/40 flex items-center gap-3 text-xs text-stone-800">
          <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
          <p className="font-medium leading-relaxed">{searchResponse.summary}</p>
        </div>
      )}

      {/* Results Grid */}
      {loading ? (
        <div className="py-20 text-center space-y-3">
          <Sparkles className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto" />
          <p className="text-xs font-semibold text-stone-600">
            Scanning vault and calculating dynamic prices within your budget...
          </p>
        </div>
      ) : searchResponse?.products?.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-stone-300 p-8 space-y-3">
          <p className="text-sm font-semibold text-stone-700">
            No jewellery found exactly in this budget bracket.
          </p>
          <p className="text-xs text-stone-500">
            Try adjusting your budget slider to ₹1,00,000 or search for other categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {searchResponse?.products?.map((product) => (
            <div key={product.id} className="flex flex-col">
              <ProductCard
                product={product}
                onOpenBreakdown={(p) => setSelectedProductForModal(p)}
              />
              {/* AI Match Rationale Badge */}
              {product.ai_match_reason && (
                <div className="mt-2 p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-900 leading-tight">
                  <span className="font-bold block text-[10px] text-[#996515] uppercase tracking-wide mb-0.5">
                    ✨ AI Rationale ({product.ai_relevance_score}% Match):
                  </span>
                  {product.ai_match_reason}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Price Breakdown Modal */}
      {selectedProductForModal && (
        <DynamicPriceBreakdownModal
          product={selectedProductForModal}
          onClose={() => setSelectedProductForModal(null)}
        />
      )}
    </div>
  );
}
