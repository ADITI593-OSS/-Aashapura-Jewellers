import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Award,
  Truck,
  RotateCcw,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';

export default function Footer() {
  const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    'Hello Aashapura Jewellers, I have an enquiry regarding jewellery.'
  )}`;

  return (
    <footer className="bg-[#0B1120] text-stone-300 pt-16 pb-12 border-t-2 border-[#D4AF37]/40">
      {/* 4 Pillars of Trust */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-stone-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/60 border border-stone-800/80">
            <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">100% BIS Hallmarked</h4>
              <p className="text-stone-400 text-xs mt-1">Every gold piece features 6-digit laser HUID code.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/60 border border-stone-800/80">
            <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Karatmeter Tested Purity</h4>
              <p className="text-stone-400 text-xs mt-1">Non-destructive XRF laser testing for 100% pure gold guarantee.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/60 border border-stone-800/80">
            <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">100% Insured Transit</h4>
              <p className="text-stone-400 text-xs mt-1">Dispatched in tamper-evident sealed luxury vaults.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-900/60 border border-stone-800/80">
            <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm">Lifetime Buyback</h4>
              <p className="text-stone-400 text-xs mt-1">Guaranteed buyback & exchange at prevailing gold rates.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#996515] p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#0B1120] rounded-full flex items-center justify-center">
                  <span className="font-serif font-bold text-[#D4AF37] text-base">AJ</span>
                </div>
              </div>
              <span className="font-serif-luxury text-xl font-bold tracking-wider text-white">
                AASHAPURA JEWELLERS
              </span>
            </div>
            <p className="text-stone-400 text-xs leading-relaxed max-w-sm">
              Crafting timeless heirloom ornaments since 1988. Known for pure 916 BIS hallmarked gold, transparent live rate dynamic pricing, and artisan craftsmanship in Mumbai’s historic Zaveri Bazaar.
            </p>
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (+91 98765 43210)</span>
              </a>
            </div>
          </div>

          {/* Jewellery Categories */}
          <div>
            <h5 className="text-white text-xs font-bold tracking-wider uppercase mb-4 text-[#D4AF37]">
              Categories
            </h5>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <Link to="/products?category=bridal-jewellery" className="hover:text-white transition-colors">
                  👑 Rivaah Bridal Sets
                </Link>
              </li>
              <li>
                <Link to="/products?category=necklaces" className="hover:text-white transition-colors">
                  Royal Necklaces
                </Link>
              </li>
              <li>
                <Link to="/products?category=rings" className="hover:text-white transition-colors">
                  Pure 22KT Gold Rings
                </Link>
              </li>
              <li>
                <Link to="/products?category=earrings" className="hover:text-white transition-colors">
                  Jhumkas & Earrings
                </Link>
              </li>
              <li>
                <Link to="/products?category=bangles" className="hover:text-white transition-colors">
                  Bangles & Kadas
                </Link>
              </li>
              <li>
                <Link to="/products?category=mangalsutra" className="hover:text-white transition-colors">
                  Sacred Mangalsutras
                </Link>
              </li>
              <li>
                <Link to="/products?category=coins" className="hover:text-white transition-colors text-[#D4AF37] font-medium">
                  🪙 24K Gold Coins & Bullion
                </Link>
              </li>
            </ul>
          </div>

          {/* AI Features & Tools */}
          <div>
            <h5 className="text-white text-xs font-bold tracking-wider uppercase mb-4 text-[#D4AF37]">
              Smart Shopping
            </h5>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <Link to="/budget-finder" className="hover:text-white transition-colors text-amber-200">
                  AI Budget Finder
                </Link>
              </li>
              <li>
                <Link to="/build-jewellery" className="hover:text-white transition-colors">
                  Build Custom Jewellery
                </Link>
              </li>
              <li>
                <Link to="/gift-advisor" className="hover:text-white transition-colors">
                  AI Gift Advisor
                </Link>
              </li>
              <li>
                <Link to="/order-tracking" className="hover:text-white transition-colors">
                  Order Tracking
                </Link>
              </li>
              <li>
                <span className="text-stone-400">Dynamic Live Price Breakdown</span>
              </li>
            </ul>
          </div>

          {/* Contact & Boutique */}
          <div>
            <h5 className="text-white text-xs font-bold tracking-wider uppercase mb-4 text-[#D4AF37]">
              Boutique & Support
            </h5>
            <div className="space-y-2.5 text-xs text-stone-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>Royal Heritage Plaza, Zaveri Bazaar, Mumbai 400002, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>support@aashapurajewellers.com</span>
              </div>
              <div className="pt-2 text-[11px] text-stone-500">
                Mon - Sat: 10:30 AM - 8:30 PM<br />
                Sunday: By Prior Appointment
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
        <p>© 2026 Aashapura Jewellers. All rights reserved. Registered BIS Hallmark License: HM/916/GOLD/2026.</p>
        <div className="flex items-center gap-4">
          <Link to="/products" className="hover:text-stone-300">Privacy Policy</Link>
          <span>•</span>
          <Link to="/products" className="hover:text-stone-300">Terms of Service</Link>
          <span>•</span>
          <Link to="/products" className="hover:text-stone-300">Hallmark Guide</Link>
        </div>
      </div>
    </footer>
  );
}
