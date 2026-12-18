import React from 'react';
import { useGoldRate } from '../context/GoldRateContext';
import { TrendingUp, RefreshCw, ShieldCheck } from 'lucide-react';

export default function GoldRateBar() {
  const { rates, fetchRates, loading } = useGoldRate();

  const rate24K = rates['24K'] || 15420;
  const rate22K = rates['22K'] || 14135;

  return (
    <div className="bg-[#5B141C] text-white text-[11px] py-1.5 px-4 border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Left: Live Gold Rates */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <span className="flex items-center gap-1.5 font-bold tracking-wider uppercase text-amber-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Today's Gold Rate:
          </span>
          <span className="font-semibold text-white">
            22K (916): <strong className="text-amber-200">₹{rate22K.toLocaleString('en-IN')}/g</strong>
          </span>
          <span className="text-amber-300/40 hidden sm:inline">•</span>
          <span className="font-semibold text-white hidden sm:inline">
            24K (999): <strong className="text-amber-200">₹{rate24K.toLocaleString('en-IN')}/g</strong>
          </span>
          <button
            onClick={fetchRates}
            title="Refresh Live Gold Rates"
            className="text-amber-300/70 hover:text-white transition-colors cursor-pointer ml-1"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin text-amber-300' : ''}`} />
          </button>
        </div>

        {/* Right: Trust Assurances */}
        <div className="flex items-center gap-3 text-amber-100/90 hidden md:flex">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-300" /> 100% Certified 916 BIS Hallmark
          </span>
          <span className="text-amber-300/40">•</span>
          <span>Free Insured Pan-India Delivery</span>
        </div>
      </div>
    </div>
  );
}
