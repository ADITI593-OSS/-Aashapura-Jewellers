import React from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { X, Calculator, ShieldCheck, Info, CheckCircle2, Award } from 'lucide-react';

export default function DynamicPriceBreakdownModal({ product, onClose }) {
  const { formatPrice, currentCurrency } = useCurrency();

  if (!product) return null;

  const pricing = product.pricing || {};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200">
        {/* Header - Tanishq Deep Burgundy */}
        <div className="bg-[#832729] text-white p-5 flex items-center justify-between border-b border-amber-400/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/10 text-amber-300">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-base font-bold text-white tracking-wide">
                Live Price Calculation Breakdown
              </h3>
              <p className="text-[11px] text-amber-200/90 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-300" /> 100% Transparent Jewellery Billing Formula
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Snapshot */}
        <div className="p-5 border-b border-stone-100 flex items-center gap-4 bg-[#FAF7F2]">
          <img
            src={product.primary_image}
            alt={product.name}
            className="w-16 h-16 object-cover rounded-xl border border-stone-200 shadow-xs"
          />
          <div>
            <h4 className="font-serif-luxury font-semibold text-sm text-stone-900 line-clamp-1">{product.name}</h4>
            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-stone-600">
              <span className="px-2 py-0.5 rounded-md bg-[#832729] text-amber-200 font-bold text-[10px]">
                {pricing.purity || product.gold_purity} (916 BIS)
              </span>
              <span>•</span>
              <span className="font-semibold text-stone-800">{pricing.gold_weight || product.gold_weight}g Net Gold Wt</span>
            </div>
          </div>
        </div>

        {/* Detailed Mathematical Breakdown */}
        <div className="p-5 space-y-3 text-xs">
          {/* 1. Gold Value */}
          <div className="flex items-center justify-between py-2 border-b border-stone-100">
            <div>
              <span className="font-semibold text-stone-800">1. Pure Gold Component</span>
              <p className="text-[11px] text-stone-500">
                {pricing.gold_weight}g × ₹{pricing.rate_per_gram?.toLocaleString('en-IN')}/g (Live {pricing.purity} Market Rate)
              </p>
            </div>
            <span className="font-bold text-stone-900 font-serif-luxury">
              {formatPrice(pricing.gold_value)}
            </span>
          </div>

          {/* 2. Wastage */}
          <div className="flex items-center justify-between py-2 border-b border-stone-100">
            <div>
              <span className="font-semibold text-stone-800">2. Wastage Charges (VA)</span>
              <p className="text-[11px] text-stone-500">{pricing.wastage_percentage}% of pure gold value (Melting & Refining)</p>
            </div>
            <span className="font-semibold text-stone-900">
              {formatPrice(pricing.wastage_amount)}
            </span>
          </div>

          {/* 3. Making Charges */}
          <div className="flex items-center justify-between py-2 border-b border-stone-100">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-stone-800">3. Artisan Making Charges</span>
                <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                  20% OFF Applied
                </span>
              </div>
              <p className="text-[11px] text-stone-500">Master goldsmith handcrafted precision</p>
            </div>
            <span className="font-semibold text-stone-900">
              {formatPrice(pricing.making_charges)}
            </span>
          </div>

          {/* Subtotal */}
          <div className="flex items-center justify-between py-1 text-stone-600">
            <span className="font-medium">Subtotal (Pre-Tax)</span>
            <span className="font-semibold">{formatPrice(pricing.subtotal)}</span>
          </div>

          {/* 6. GST */}
          <div className="flex items-center justify-between py-2 border-b border-stone-200">
            <div>
              <span className="font-semibold text-stone-800">5. Statutory Govt GST ({pricing.gst_percentage}%)</span>
              <p className="text-[11px] text-stone-500">Official 3% GST on Gold & Gemstone Jewellery</p>
            </div>
            <span className="font-semibold text-stone-900">
              {formatPrice(pricing.gst_amount)}
            </span>
          </div>

          {/* 7. Total Final Price */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-[#FAF5E6] via-amber-50/50 to-[#FAF5E6] border border-amber-300/80 shadow-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#832729]" />
              <div>
                <span className="text-xs font-bold text-stone-800 block">Total Final Price (All Inclusive)</span>
                <span className="text-[10px] text-stone-500">100% Certified 916 BIS Hallmark</span>
              </div>
            </div>
            <span className="text-lg font-bold text-[#832729] font-serif-luxury">
              {formatPrice(pricing.total_price)}
            </span>
          </div>

          {/* Note about snapshot */}
          <div className="flex items-start gap-2 pt-1 text-[11px] text-stone-500">
            <Info className="w-4 h-4 text-[#832729] shrink-0 mt-0.5" />
            <p>
              <b>Price Snapshot Protection:</b> When you confirm your order, this exact gold rate and charge breakdown is frozen into your tax invoice.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-100 flex items-center justify-between">
          <span className="text-[11px] text-stone-500 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Purity tested via Karatmeter
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#832729] hover:bg-[#681c20] text-white font-medium text-xs transition-colors cursor-pointer"
          >
            Close Breakdown
          </button>
        </div>
      </div>
    </div>
  );
}
