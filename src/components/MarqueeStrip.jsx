import React from 'react';
import { MARQUEE_ITEMS } from '../data/products';

export default function MarqueeStrip() {
  // Duplicate items twice so the seamless CSS loop runs smoothly without gaps
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-wrapper w-full bg-[#040d0b] border-y border-white/10 py-3 overflow-hidden select-none">
      <div className="animate-marquee flex items-center gap-4">
        {repeated.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 shrink-0"
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs sm:text-sm font-semibold text-white/90 tracking-wide">
              {item.name}
            </span>
            <span className="text-[10px] font-bold tracking-widest text-white/45 uppercase">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
