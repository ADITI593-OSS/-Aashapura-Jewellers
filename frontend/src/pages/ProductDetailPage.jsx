import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';
import { useCurrency } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import {
  ShieldCheck,
  Award,
  Truck,
  RotateCcw,
  Heart,
  ShoppingBag,
  MessageCircle,
  Calculator,
  Star,
  CheckCircle2,
  Info,
  Sparkles,
  ChevronRight,
  Share2,
} from 'lucide-react';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user, isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPurity, setSelectedPurity] = useState('22K');
  const [selectedSize, setSelectedSize] = useState('Standard');
  const [customEngraving, setCustomEngraving] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const [added, setAdded] = useState(false);
  const [reviews, setReviews] = useState([]);

  // Review submission state
  const [newRating, setNewRating] = useState(5);
  const [newTitle, setNewTitle] = useState('');
  const [newComment, setNewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const [prodRes, revRes] = await Promise.all([
          api.get(`/products/${id}/?preview_purity=${selectedPurity}`),
          api.get(`/reviews/product/${id}/`),
        ]);
        setProduct(prodRes.data);
        setActiveImage(prodRes.data.primary_image);
        setSelectedPurity(prodRes.data.gold_purity);
        setReviews(revRes.data || []);
      } catch (err) {
        console.error('Failed to load product:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // Recalculate if user toggles purity preview
  const handlePurityChange = async (purity) => {
    setSelectedPurity(purity);
    try {
      const res = await api.get(`/products/${id}/?preview_purity=${purity}`);
      setProduct(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddToCart = async () => {
    if (!product) return;
    await addToCart(product.id, quantity, selectedPurity, selectedSize, customEngraving);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setReviewSubmitting(true);
    try {
      const res = await api.post(`/reviews/product/${id}/`, {
        rating: newRating,
        title: newTitle,
        comment: newComment,
        author_name: user?.first_name ? `${user.first_name} ${user.last_name}` : 'Jewellery Lover',
      });
      setReviews([res.data, ...reviews]);
      setNewComment('');
      setNewTitle('');
      setReviewSuccess(true);
      setTimeout(() => setReviewSuccess(false), 3000);
    } catch (err) {
      console.error('Review submit error:', err);
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3">
        <Sparkles className="w-8 h-8 text-[#D4AF37] animate-spin" />
        <p className="text-xs font-semibold text-stone-600">Retrieving hallmarked item details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold font-serif-luxury text-stone-900">Product Not Found</h2>
        <Link to="/products" className="text-xs text-[#996515] underline mt-2 inline-block">
          Return to All Jewellery
        </Link>
      </div>
    );
  }

  const pricing = product.pricing || {};
  const isFavorited = isInWishlist(product.id);

  const whatsappMessage = `Hello Aashapura Jewellers, I am interested in purchasing:\n*${product.name}*\nSKU: ${product.sku}\nPurity: ${selectedPurity}\nEstimated Price: ₹${pricing.total_price?.toLocaleString('en-IN')}\nCould you share further details?`;
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-stone-500">
        <Link to="/" className="hover:text-stone-900">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/products" className="hover:text-stone-900">Jewellery</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to={`/products?category=${product.category_slug}`} className="hover:text-stone-900">
          {product.category_name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-stone-900 font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Gallery Media */}
        <div className="space-y-4 sticky top-28">
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-stone-100 border border-stone-200 shadow-md">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {/* Top Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#832729] text-amber-200 border border-amber-400/30 shadow-md">
                {selectedPurity === '24K' ? '24KT (999 Pure)' : selectedPurity === '22K' ? '22KT (916 BIS)' : '18KT (750 Fine)'} Hallmark
              </span>
            </div>

            <button
              onClick={() => toggleWishlist(product)}
              className="absolute top-4 right-4 p-3 rounded-full bg-white/90 hover:bg-white text-stone-700 shadow-md transition-transform active:scale-95 cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 ${
                  isFavorited ? 'fill-rose-500 text-rose-500' : 'text-stone-600'
                }`}
              />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveImage(product.primary_image)}
              className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                activeImage === product.primary_image
                  ? 'border-[#D4AF37] shadow-md'
                  : 'border-stone-200 opacity-70 hover:opacity-100'
              }`}
            >
              <img src={product.primary_image} alt="" className="w-full h-full object-cover" />
            </button>
            {product.gallery_images?.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img.image_url)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                  activeImage === img.image_url
                    ? 'border-[#D4AF37] shadow-md'
                    : 'border-stone-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img.image_url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Specs & Dynamic Pricing Engine */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
              <span>SKU: {product.sku}</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% In Stock & Ready to Dispatch
              </span>
            </div>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-stone-950">
              {product.name}
            </h1>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">{product.description}</p>
          </div>

          {/* Dynamic Price Highlight Box */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#FAF5E6] via-white to-[#FAF7F2] border-2 border-[#832729]/30 shadow-md space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#832729] uppercase tracking-wider block">
                  Current Live Dynamic Price:
                </span>
                <span className="text-3xl font-bold font-serif-luxury text-stone-950">
                  {formatPrice(pricing.total_price)}
                </span>
              </div>
              <span className="text-xs text-stone-500 font-medium">Includes 3% Statutory GST</span>
            </div>

            {/* Purity Switcher */}
            <div className="pt-2 border-t border-amber-200/60">
              <label className="text-xs font-bold text-stone-800 uppercase tracking-wide block mb-1.5">
                Select / Preview Gold Purity:
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['24K', '22K', '18K'].map((purity) => (
                  <button
                    key={purity}
                    onClick={() => handlePurityChange(purity)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${
                      selectedPurity === purity
                        ? 'bg-[#832729] text-white shadow-sm ring-2 ring-amber-400/50'
                        : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    {purity === '24K' ? '24KT (999)' : purity === '22K' ? '22KT (916)' : '18KT (750)'}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-stone-500 mt-1.5">
                Rate applied: ₹{pricing.rate_per_gram?.toLocaleString('en-IN')}/g ({selectedPurity})
              </p>
            </div>

            {/* Transparent Breakdown Card */}
            <div className="p-4 rounded-xl bg-white border border-amber-200/80 text-xs space-y-2">
              <div className="flex items-center gap-1.5 text-stone-900 font-bold border-b border-stone-100 pb-2">
                <Calculator className="w-4 h-4 text-[#996515]" />
                <span>Transparent Cost Calculation Breakdown</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Gold Weight & Value ({pricing.gold_weight}g):</span>
                <span className="font-semibold text-stone-900">{formatPrice(pricing.gold_value)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Wastage Charges ({pricing.wastage_percentage}%):</span>
                <span className="font-semibold text-stone-900">{formatPrice(pricing.wastage_amount)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Making Charges (Handcraft):</span>
                <span className="font-semibold text-stone-900">{formatPrice(pricing.making_charges)}</span>
              </div>
              <div className="flex justify-between text-stone-600 pt-1 border-t border-stone-100">
                <span>Statutory GST (3%):</span>
                <span className="font-semibold text-stone-900">{formatPrice(pricing.gst_amount)}</span>
              </div>
            </div>
          </div>

          {/* Size & Custom Engraving Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-stone-800 uppercase tracking-wide block mb-1">
                Jewellery Size / Length
              </label>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs font-semibold text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              >
                <option value="Standard">Standard Free Size</option>
                <option value="Size 12 (Ring)">Size 12 (Ring)</option>
                <option value="Size 14 (Ring)">Size 14 (Ring)</option>
                <option value="Size 16 (Ring)">Size 16 (Ring)</option>
                <option value="Size 2.4 (Bangle)">Size 2.4 (Bangle)</option>
                <option value="Size 2.6 (Bangle)">Size 2.6 (Bangle)</option>
                <option value="18 Inch (Chain)">18 Inch (Chain)</option>
                <option value="22 Inch (Chain)">22 Inch (Chain)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-stone-800 uppercase tracking-wide block mb-1">
                Custom Laser Engraving (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Initials or Date"
                maxLength={20}
                value={customEngraving}
                onChange={(e) => setCustomEngraving(e.target.value)}
                className="w-full bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
              />
            </div>
          </div>

          {/* Quantity & CTA Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              {/* Quantity */}
              <div className="flex items-center border border-stone-300 rounded-xl bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2.5 text-xs font-bold text-stone-600 hover:text-stone-900 cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 text-xs font-bold text-stone-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2.5 text-xs font-bold text-stone-600 hover:text-stone-900 cursor-pointer"
                >
                  +
                </button>
              </div>

              {/* Add to Bag */}
              <button
                onClick={handleAddToCart}
                className={`flex-1 py-3 px-6 rounded-xl text-xs sm:text-sm font-bold tracking-wider uppercase flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#832729] hover:bg-[#681C23] text-white shadow-xs'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span>{added ? 'Added to Bag!' : 'Add to Shopping Bag'}</span>
              </button>
            </div>

            {/* Direct WhatsApp Enquiry */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-6 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire with Master Goldsmith on WhatsApp</span>
            </a>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-200 text-[11px] text-stone-600">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Certified 916 BIS Hallmark</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#D4AF37]" />
              <span>100% Insured Armed Transit</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Karatmeter Pure Gold Tested</span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4 text-[#D4AF37]" />
              <span>Lifetime Buyback Guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews & Ratings */}
      <section className="border-t border-stone-200 pt-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif-luxury text-2xl font-bold text-stone-900">
              Customer Reviews & Verified Ratings
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Read real feedback from verified patrons who purchased this masterpiece.
            </p>
          </div>
          <div className="flex items-center gap-1 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-xs font-bold text-stone-800 ml-2">({reviews.length} Reviews)</span>
          </div>
        </div>

        {/* Write Review Form */}
        <form
          onSubmit={handleReviewSubmit}
          className="p-6 bg-stone-50 rounded-2xl border border-stone-200 space-y-4"
        >
          <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wide">
            Leave a Customer Review
          </h4>
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-stone-700">Rating:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setNewRating(s)}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-5 h-5 ${
                      s <= newRating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Headline / Title (e.g. Gorgeous craftsmanship)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="px-3.5 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
            />
          </div>
          <textarea
            rows={3}
            placeholder="Share your experience regarding purity, weight accuracy, packaging, or design..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            required
            className="w-full px-3.5 py-2 bg-white border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
          />
          {reviewSuccess && (
            <p className="text-xs font-semibold text-emerald-700">Thank you! Your review has been recorded.</p>
          )}
          <button
            type="submit"
            disabled={reviewSubmitting}
            className="px-5 py-2.5 bg-stone-900 hover:bg-[#996515] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            {reviewSubmitting ? 'Posting...' : 'Submit Review'}
          </button>
        </form>

        {/* Existing Reviews List */}
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-xs text-stone-500 italic">No reviews yet. Be the first to share your thoughts!</p>
          ) : (
            reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-stone-900">{rev.author_name}</span>
                    {rev.is_verified_purchase && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Verified Purchase
                      </span>
                    )}
                  </div>
                  <div className="flex items-center text-amber-400">
                    {[...Array(rev.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>
                {rev.title && <h5 className="font-semibold text-xs text-stone-800">{rev.title}</h5>}
                <p className="text-xs text-stone-600 leading-relaxed">{rev.comment}</p>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
