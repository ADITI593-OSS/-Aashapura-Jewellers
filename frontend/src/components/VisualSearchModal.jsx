import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useCurrency } from '../context/CurrencyContext';
import {
  Camera,
  Upload,
  X,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react';

export default function VisualSearchModal({ isOpen, onClose }) {
  const { formatPrice } = useCurrency();
  const [selectedImage, setSelectedImage] = useState(null);
  const [sampleTag, setSampleTag] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  if (!isOpen) return null;

  const samplePresets = [
    {
      title: 'Bridal Choker',
      tag: 'Choker',
      hint: 'Bridal Jewellery',
      img: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=300&q=80',
    },
    {
      title: 'Solitaire Ring',
      tag: 'Solitaire',
      hint: 'Rings',
      img: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=300&q=80',
    },
    {
      title: 'Heritage Jhumkas',
      tag: 'Jhumkas',
      hint: 'Earrings',
      img: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=300&q=80',
    },
    {
      title: 'Royal Bangles',
      tag: 'Kada',
      hint: 'Bangles',
      img: 'https://images.unsplash.com/photo-1611591475870-077553f191b7?auto=format&fit=crop&w=300&q=80',
    },
  ];

  const handlePresetSelect = async (preset) => {
    setSelectedImage(preset.img);
    setSampleTag(preset.tag);
    setLoading(true);
    try {
      const res = await api.post('/ai/visual-search/', {
        category_hint: preset.hint,
        sample_tag: preset.tag,
      });
      setResults(res.data.results || []);
    } catch (err) {
      console.error('Visual search failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelectedImage(url);
      setSampleTag('Custom Upload');
      triggerSearch('Jewellery');
    }
  };

  const triggerSearch = async (hint) => {
    setLoading(true);
    try {
      const res = await api.post('/ai/visual-search/', { category_hint: hint });
      setResults(res.data.results || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-stone-200 flex flex-col">
        {/* Header */}
        <div className="bg-[#0B1120] text-white p-5 flex items-center justify-between border-b border-[#D4AF37]/30">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37]">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-base font-bold text-white">
                AI Visual Jewellery Search
              </h3>
              <p className="text-[11px] text-[#D4AF37]">
                Upload a photo or choose a design to match from our Vault
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Upload Area / Sample selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
              1. Upload Photo or Select a Design Inspiration
            </label>

            {/* Presets */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {samplePresets.map((preset, i) => (
                <button
                  key={i}
                  onClick={() => handlePresetSelect(preset)}
                  className={`p-2 rounded-xl border text-left transition-all group cursor-pointer ${
                    selectedImage === preset.img
                      ? 'border-[#D4AF37] bg-[#FAF5E6] ring-2 ring-[#D4AF37]/40'
                      : 'border-stone-200 hover:border-stone-400 bg-stone-50'
                  }`}
                >
                  <img
                    src={preset.img}
                    alt={preset.title}
                    className="w-full h-20 object-cover rounded-lg mb-1.5 shadow-xs"
                  />
                  <p className="text-[11px] font-semibold text-stone-900 truncate">
                    {preset.title}
                  </p>
                </button>
              ))}
            </div>

            {/* Upload File Input */}
            <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-stone-300 hover:border-[#D4AF37] rounded-xl bg-stone-50/50 hover:bg-[#FAF5E6]/40 cursor-pointer transition-colors text-xs font-semibold text-stone-700">
              <Upload className="w-4 h-4 text-[#996515]" />
              <span>Or Upload Custom Jewellery Photo from Device</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Results Showcase */}
          {loading && (
            <div className="py-8 text-center space-y-2">
              <Sparkles className="w-7 h-7 text-[#D4AF37] animate-spin mx-auto" />
              <p className="text-xs font-semibold text-stone-700">
                AI analyzing visual contours, gold tone, and intricate craft...
              </p>
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                  Matched Jewellery in Vault
                </span>
                <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {results.length} Visually Similar Pieces
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map((item) => (
                  <Link
                    key={item.id}
                    to={`/products/${item.id}`}
                    onClick={onClose}
                    className="flex items-center gap-3 p-3 rounded-xl border border-stone-200 hover:border-[#D4AF37] hover:bg-[#FAF5E6]/50 transition-all group"
                  >
                    <img
                      src={item.primary_image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg border border-stone-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                          {item.visual_similarity}
                        </span>
                        <span className="text-[10px] text-stone-500">{item.gold_purity}</span>
                      </div>
                      <h4 className="text-xs font-semibold text-stone-900 group-hover:text-[#996515] truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs font-bold text-stone-950 font-serif-luxury mt-1">
                        {formatPrice(item.current_price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
