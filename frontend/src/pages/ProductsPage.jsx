import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client';
import ProductCard from '../components/ProductCard';
import DynamicPriceBreakdownModal from '../components/DynamicPriceBreakdownModal';
import {
  SlidersHorizontal,
  Filter,
  X,
  RotateCcw,
  Sparkles,
  ChevronDown,
  Layers,
} from 'lucide-react';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter states
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';
  const purityParam = searchParams.get('purity') || '';
  const diamondParam = searchParams.get('is_diamond') || '';
  const trendingParam = searchParams.get('trending') || '';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [selectedPurity, setSelectedPurity] = useState(purityParam);
  const [isDiamond, setIsDiamond] = useState(diamondParam);
  const [maxPrice, setMaxPrice] = useState(500000);
  const [sortBy, setSortBy] = useState('newest');

  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  useEffect(() => {
    const fetchCats = async () => {
      try {
        const res = await api.get('/products/categories/');
        setCategories(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCats();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory) params.append('category', selectedCategory);
      if (selectedPurity) params.append('purity', selectedPurity);
      if (isDiamond) params.append('is_diamond', isDiamond);
      if (searchParam) params.append('search', searchParam);
      if (trendingParam) params.append('trending', 'true');
      if (maxPrice < 500000) params.append('max_price', maxPrice);
      if (sortBy) params.append('sort_by', sortBy);

      const res = await api.get(`/products/?${params.toString()}`);
      setProducts(res.data || []);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, selectedPurity, isDiamond, maxPrice, sortBy, searchParam, trendingParam]);

  const handleResetFilters = () => {
    setSelectedCategory('');
    setSelectedPurity('');
    setIsDiamond('');
    setMaxPrice(500000);
    setSortBy('newest');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title & Search context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <h1 className="font-serif-luxury text-3xl font-bold text-stone-900">
            {selectedCategory
              ? `${selectedCategory.replace(/-/g, ' ').toUpperCase()}`
              : searchParam
              ? `Results for "${searchParam}"`
              : 'Precious Jewellery Catalog'}
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            Displaying {products.length} pieces dynamically calculated at today’s official gold rates.
          </p>
        </div>

        {/* Sorting Dropdown & Mobile Filter Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden px-3.5 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Filter className="w-4 h-4 text-[#996515]" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs text-stone-500 hidden sm:inline">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] cursor-pointer shadow-2xs"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="weight_asc">Gold Weight: Light to Heavy</option>
              <option value="weight_desc">Gold Weight: Heavy to Light</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar (Desktop) */}
        <div className="hidden lg:block space-y-6 bg-white p-6 rounded-2xl border border-stone-200/90 shadow-xs h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-stone-100">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-900">
              <SlidersHorizontal className="w-4 h-4 text-[#996515]" />
              <span>Refine Catalog</span>
            </div>
            <button
              onClick={handleResetFilters}
              className="text-[11px] text-[#996515] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wide">Category</h4>
            <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedCategory('')}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                  selectedCategory === ''
                    ? 'bg-[#FAF5E6] text-[#996515] font-bold'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                All Categories
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCategory(c.slug)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    selectedCategory === c.slug
                      ? 'bg-[#FAF5E6] text-[#996515] font-bold'
                      : 'text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Gold Purity */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wide">Gold Purity</h4>
            <div className="grid grid-cols-3 gap-1.5">
              {['24K', '22K', '18K'].map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPurity(selectedPurity === p ? '' : p)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold text-center transition-all cursor-pointer ${
                    selectedPurity === p
                      ? 'bg-stone-900 text-[#D4AF37] shadow-xs'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200/70'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Maximum Price Range Slider */}
          <div className="space-y-2 pt-2 border-t border-stone-100">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wide">Max Budget</h4>
              <span className="text-xs font-bold text-[#832729]">
                {maxPrice >= 1000000 ? 'Any Budget' : `₹${maxPrice.toLocaleString('en-IN')}`}
              </span>
            </div>
            <input
              type="range"
              min="20000"
              max="1000000"
              step="25000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="w-full accent-[#832729] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-stone-400">
              <span>₹20k</span>
              <span>₹5 Lakh</span>
              <span>₹10 Lakh+</span>
            </div>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="py-20 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto" />
              <p className="text-xs font-semibold text-stone-600">
                Fetching live market dynamic jewellery prices...
              </p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-stone-300 p-8 space-y-4">
              <Layers className="w-12 h-12 text-stone-300 mx-auto" />
              <h3 className="font-serif-luxury text-lg font-bold text-stone-900">
                No matching jewellery found
              </h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Try widening your price range or adjusting filters to discover other hallmarked creations.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2 rounded-xl bg-stone-900 text-white text-xs font-semibold hover:bg-[#996515] transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenBreakdown={(p) => setSelectedProductForModal(p)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Price Modal */}
      {selectedProductForModal && (
        <DynamicPriceBreakdownModal
          product={selectedProductForModal}
          onClose={() => setSelectedProductForModal(null)}
        />
      )}
    </div>
  );
}
