import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Check, CupSoda } from 'lucide-react';

export default function ProductCard({ item, brandName, quantityInCart, onAddToCart }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="group relative flex-shrink-0 w-[220px] sm:w-[245px] snap-start rounded-2xl bg-white/[0.04] border border-white/10 hover:border-white/25 p-3.5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
    >
      {/* Tinted Product Image Area */}
      <div
        className="relative h-44 w-full rounded-xl overflow-hidden flex items-center justify-center mb-3.5"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${item.accentColor}30 0%, transparent 78%)`,
          border: `1px solid ${item.accentColor}26`,
        }}
      >
        {item.badge && (
          <span
            className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md"
            style={{ backgroundColor: `${item.accentColor}40`, border: `1px solid ${item.accentColor}66` }}
          >
            {item.badge}
          </span>
        )}

        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            onError={() => setImgError(true)}
            className={`h-36 w-36 object-contain group-hover:scale-105 transition-transform duration-300 ${
              item.image.includes('-Photoroom')
                ? 'mix-blend-normal drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]'
                : 'mix-blend-lighten'
            }`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-center px-3">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-2 shadow-lg group-hover:scale-110 transition-transform duration-300"
              style={{
                backgroundColor: `${item.accentColor}22`,
                border: `1px solid ${item.accentColor}55`,
              }}
            >
              <CupSoda className="w-8 h-8" style={{ color: item.accentColor }} />
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-white/45">
              {brandName}
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="flex flex-col flex-1 justify-between gap-3">
        <div>
          <h4 className="font-display text-base font-bold text-white leading-snug line-clamp-2">
            {item.name}
          </h4>
          <p className="text-xs text-white/50 mt-0.5">{item.volume}</p>
        </div>

        {/* Price + Add Button */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div className="font-display text-lg font-extrabold text-white">
            <span className="text-emerald-400 mr-0.5">₹</span>
            {item.price}
          </div>

          <button
            onClick={() => onAddToCart({ ...item, brand: brandName })}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              quantityInCart > 0
                ? 'bg-emerald-500 text-[#061310] shadow-[0_0_16px_rgba(16,185,129,0.4)]'
                : 'bg-white/10 hover:bg-emerald-500 text-white hover:text-[#061310]'
            }`}
          >
            {quantityInCart > 0 ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Added ({quantityInCart})</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
