import React from 'react';
import { Clock, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { SHOP_CONFIG } from '../data/products';

export default function Footer() {
  const whatsappUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hi Sri 96 Fresh Juice Corner! I have a question about your menu.'
  )}`;

  return (
    <footer className="bg-[#040d0b] border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {/* Column 1: Shop Name & Tagline */}
        <div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-2xl font-black tracking-wider text-white">
              {SHOP_CONFIG.name}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-emerald-400 uppercase mt-1">
              {SHOP_CONFIG.subtitle}
            </span>
          </div>
          <p className="text-sm text-white/55 mt-3 max-w-xs leading-relaxed">
            House-made fresh juices &amp; thick shakes alongside chilled imported energy drinks, hydration, sodas, and global snacks.
          </p>
        </div>

        {/* Column 2: Opening Hours & Directions */}
        <div className="space-y-3">
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">
            Visit &amp; Hours
          </h4>
          <div className="flex items-start gap-2.5 text-sm text-white/65">
            <Clock className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
            <span>{SHOP_CONFIG.hours}</span>
          </div>
          <div className="flex items-start gap-2.5 text-sm text-white/65">
            <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
            <div>
              <p>{SHOP_CONFIG.address}</p>
              <a
                href={SHOP_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 text-xs font-semibold mt-1"
              >
                <span>Get Google Maps Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Column 3: WhatsApp Quick Contact */}
        <div className="space-y-3">
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white/90">
            Quick Order &amp; Contact
          </h4>
          <p className="text-sm text-white/55">
            Need bulk party orders or want to check today&apos;s fresh fruit specials?
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#061310] text-xs font-extrabold tracking-wide transition-all shadow-[0_0_20px_rgba(16,185,129,0.28)]"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
        <span>© {new Date().getFullYear()} Sri 96 Fresh Juice Corner. All rights reserved.</span>
        <span>Energy • Hydration • Fresh Juice • Global Snacks</span>
      </div>
    </footer>
  );
}
