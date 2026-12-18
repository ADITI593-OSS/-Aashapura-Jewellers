import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import {
  SlidersHorizontal,
  Calculator,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  MessageCircle,
  Gem,
  Award,
  Layers,
} from 'lucide-react';

export default function BuildJewelleryPage() {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();

  const [jewelleryType, setJewelleryType] = useState('Ring');
  const [designStyle, setDesignStyle] = useState('Classic');
  const [purity, setPurity] = useState('22K');
  const [weight, setWeight] = useState(8.5);
  const [hasDiamond, setHasDiamond] = useState(false);
  const [diamondCarat, setDiamondCarat] = useState(0.30);
  const [size, setSize] = useState('Standard');
  const [notes, setNotes] = useState('');

  const [calculatedPrice, setCalculatedPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [orderedSuccess, setOrderedSuccess] = useState(false);

  const calculateEstimate = async () => {
    setLoading(true);
    try {
      const res = await api.post('/ai/calculate-custom/', {
        jewellery_type: jewelleryType,
        design_style: designStyle,
        purity,
        weight,
        has_diamond: hasDiamond,
        diamond_carat: diamondCarat,
      });
      setCalculatedPrice(res.data);
    } catch (err) {
      console.error('Calculation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    calculateEstimate();
  }, [jewelleryType, designStyle, purity, weight, hasDiamond, diamondCarat]);

  const whatsappCustomMessage = `Hello Aashapura Jewellers, I would like to order a bespoke custom piece:\n*Type:* ${jewelleryType}\n*Design:* ${designStyle}\n*Purity:* ${purity} Gold\n*Weight:* ${weight}g\n*Diamonds:* ${hasDiamond ? `${diamondCarat} Carat` : 'None'}\n*Estimated Price:* ₹${calculatedPrice?.final_estimated_price?.toLocaleString('en-IN')}\nCould you connect me with a Goldsmith?`;
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappCustomMessage)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF5E6] text-[#996515] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-wider">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Interactive Custom Goldsmith Studio</span>
        </div>
        <h1 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-stone-900">
          Build Your Bespoke Jewellery
        </h1>
        <p className="text-xs text-stone-600 leading-relaxed">
          Configure every specification—from gold purity and gram weight to certified diamonds and handcrafted design styles. Price updates dynamically in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 Cols: Step-by-Step Customizer */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-8">
          {/* Step 1: Jewellery Type */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
              Step 1: Select Jewellery Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {['Ring', 'Necklace', 'Pendant', 'Bracelet', 'Bangle'].map((type) => (
                <button
                  key={type}
                  onClick={() => setJewelleryType(type)}
                  className={`py-3 px-3 rounded-2xl text-xs font-bold text-center transition-all cursor-pointer ${
                    jewelleryType === type
                      ? 'bg-stone-900 text-[#D4AF37] shadow-md ring-2 ring-[#D4AF37]/40'
                      : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Design Style */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
              Step 2: Select Craftsmanship Style
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                { name: 'Classic', desc: 'Sleek, timeless simplicity' },
                { name: 'Floral Filigree', desc: 'Delicate openwork jaali' },
                { name: 'Temple Royal', desc: 'Antique divine carvings' },
                { name: 'Modern Minimalist', desc: 'Geometric & lightweight' },
                { name: 'Antique Heritage', desc: 'Matte aged royal polish' },
              ].map((style) => (
                <button
                  key={style.name}
                  onClick={() => setDesignStyle(style.name)}
                  className={`p-3 rounded-2xl text-left transition-all cursor-pointer ${
                    designStyle === style.name
                      ? 'bg-[#FAF5E6] border-2 border-[#D4AF37] text-[#996515] shadow-xs'
                      : 'bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-800'
                  }`}
                >
                  <p className="text-xs font-bold">{style.name}</p>
                  <p className="text-[10px] text-stone-500 mt-0.5">{style.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Gold Purity */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-900 uppercase tracking-wider block">
              Step 3: Choose Gold Purity Grade
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { purity: '24K', title: '99.9% Pure Fine Gold', desc: 'Investment grade luster' },
                { purity: '22K', title: '91.6% BIS Hallmark', desc: 'Standard for bridal jewellery' },
                { purity: '18K', title: '75.0% Fine Gold', desc: 'Durable & diamond-ready' },
              ].map((p) => (
                <button
                  key={p.purity}
                  onClick={() => setPurity(p.purity)}
                  className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer ${
                    purity === p.purity
                      ? 'bg-stone-900 text-white shadow-md ring-2 ring-[#D4AF37]/50'
                      : 'bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-800'
                  }`}
                >
                  <span className={`text-xs font-bold block ${purity === p.purity ? 'text-[#D4AF37]' : ''}`}>
                    {p.purity} Gold
                  </span>
                  <p className="text-[10px] opacity-80 mt-0.5">{p.title}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Weight Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <label className="text-stone-900 uppercase tracking-wider">
                Step 4: Custom Net Gold Weight
              </label>
              <span className="text-base font-bold text-[#996515] font-serif-luxury">
                {weight} grams
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="50"
              step="0.5"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full accent-[#996515] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>Light (3.0g)</span>
              <span>Medium (20.0g)</span>
              <span>Royal Heavy (50.0g)</span>
            </div>
          </div>

          {/* Step 5: Diamond Inclusion */}
          <div className="space-y-3 pt-2 border-t border-stone-100">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                Step 5: Natural Certified Diamonds
              </label>
              <button
                type="button"
                onClick={() => setHasDiamond(!hasDiamond)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  hasDiamond ? 'bg-sky-700 text-white' : 'bg-stone-200 text-stone-700'
                }`}
              >
                {hasDiamond ? 'Diamonds Added' : 'No Diamonds'}
              </button>
            </div>

            {hasDiamond && (
              <div className="p-4 bg-sky-50/70 rounded-2xl border border-sky-100 space-y-3 animate-in fade-in">
                <div className="flex items-center justify-between text-xs text-sky-900 font-semibold">
                  <span>Diamond Carat Weight:</span>
                  <span className="font-bold">{diamondCarat} Carats (VVS-VS Clarity)</span>
                </div>
                <input
                  type="range"
                  min="0.10"
                  max="1.50"
                  step="0.05"
                  value={diamondCarat}
                  onChange={(e) => setDiamondCarat(Number(e.target.value))}
                  className="w-full accent-sky-700 cursor-pointer"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Live Dynamic Cost Card */}
        <div className="bg-[#0B1120] text-white rounded-3xl p-6 sm:p-8 border border-[#D4AF37]/40 shadow-2xl space-y-6 sticky top-28">
          <div>
            <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider block">
              Live Custom Quotation
            </span>
            <h3 className="font-serif-luxury text-2xl font-bold text-white mt-1">
              Estimated Price
            </h3>
            <div className="text-3xl font-bold font-serif-luxury text-[#D4AF37] mt-2">
              {formatPrice(calculatedPrice?.final_estimated_price || 0)}
            </div>
            <p className="text-[11px] text-stone-400 mt-1">Includes 3% Statutory GST</p>
          </div>

          {/* Breakdown Items */}
          <div className="space-y-2.5 text-xs border-t border-stone-800 pt-4 text-stone-300">
            <div className="flex justify-between">
              <span>Gold Net Value ({weight}g @ ₹{calculatedPrice?.rate_per_gram}/g):</span>
              <span className="font-semibold text-white">
                {formatPrice(calculatedPrice?.gold_value)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Wastage ({calculatedPrice?.wastage_percentage}%):</span>
              <span className="font-semibold text-white">
                {formatPrice(calculatedPrice?.wastage_amount)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Making Craftsmanship ({designStyle}):</span>
              <span className="font-semibold text-white">
                {formatPrice(calculatedPrice?.making_charges)}
              </span>
            </div>
            {hasDiamond && (
              <div className="flex justify-between text-sky-400">
                <span>Diamonds ({diamondCarat} Carat VVS):</span>
                <span className="font-semibold">
                  {formatPrice(calculatedPrice?.diamond_charges)}
                </span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-stone-800 text-stone-400">
              <span>GST (3%):</span>
              <span className="font-semibold text-white">
                {formatPrice(calculatedPrice?.gst_amount)}
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Connect with Master Goldsmith</span>
            </a>
          </div>

          <div className="pt-2 text-[10px] text-stone-400 text-center leading-relaxed">
            🛡️ All bespoke pieces are handcrafted in our Zaveri Bazaar workshop and stamped with official 6-digit laser HUID hallmark certificate upon completion.
          </div>
        </div>
      </div>
    </div>
  );
}
