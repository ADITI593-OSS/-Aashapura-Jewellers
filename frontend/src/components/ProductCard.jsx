import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingBag, Calculator, Check, ShieldCheck } from 'lucide-react';

export default function ProductCard({ product, onOpenBreakdown }) {
  const { formatPrice } = useCurrency();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    await addToCart(product.id, 1, product.gold_purity, 'Standard');
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBreakdownClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onOpenBreakdown(product);
  };

  const hallmarkText =
    product.gold_purity === '24K'
      ? '24KT (999 Pure)'
      : product.gold_purity === '22K'
      ? '22KT (916 BIS)'
      : product.gold_purity === '18K'
      ? '18KT (750 Fine)'
      : `${product.gold_purity} Gold`;

  return (
    <div className="group bg-white rounded-2xl border border-stone-200 hover:border-[#832729] hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden">
      {/* Product Image Area */}
      <div className="relative aspect-square overflow-hidden bg-[#FAF8F5]">
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.primary_image}
            alt={product.name}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </Link>

        {/* Purity & Hallmark Tag */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#832729] text-white shadow-xs">
            {hallmarkText}
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label="Wishlist"
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/90 hover:bg-white text-stone-600 hover:text-[#832729] shadow-sm transition-all cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorited ? 'fill-[#832729] text-[#832729]' : ''
            }`}
          />
        </button>
      </div>

      {/* Product Information */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[11px] text-stone-500 mb-1">
            <span className="font-medium text-[#832729] truncate">{product.category_name || 'Jewellery'}</span>
            <span className="font-semibold text-stone-700 bg-stone-100 px-1.5 py-0.5 rounded">
              {product.gold_weight}g Net Wt
            </span>
          </div>

          <Link to={`/products/${product.id}`} className="block">
            <h3 className="font-serif-luxury text-sm font-semibold text-stone-900 group-hover:text-[#832729] transition-colors line-clamp-2 min-h-[2.5rem] leading-snug">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-2 border-t border-stone-100 space-y-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-lg font-bold text-stone-950 font-serif-luxury">
              {formatPrice(product.current_price)}
            </span>
            <button
              onClick={handleBreakdownClick}
              className="text-[11px] font-semibold text-[#832729] hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              <Calculator className="w-3 h-3" />
              <span>Price Breakup</span>
            </button>
          </div>

          {/* Clean Add to Bag Button */}
          <button
            onClick={handleAddToCart}
            disabled={!product.is_in_stock}
            className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs ${
              added
                ? 'bg-emerald-600 text-white'
                : product.is_in_stock
                ? 'bg-[#832729] hover:bg-[#681C23] text-white'
                : 'bg-stone-200 text-stone-400 cursor-not-allowed'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added to Bag</span>
              </>
            ) : product.is_in_stock ? (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </>
            ) : (
              <span>Sold Out</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
