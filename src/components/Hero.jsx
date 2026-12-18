import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowDown, MessageCircle } from 'lucide-react';
import { HERO_SLIDES } from '../data/heroSlides';
import { SHOP_CONFIG } from '../data/products';

const coverflowSpring = {
  type: 'spring',
  stiffness: 320,
  damping: 28,
  mass: 0.8,
  restDelta: 0.001,
  restSpeed: 0.001,
};

const AMBIENT_PARTICLES = [
  { id: 'p1', top: '18%', left: '34%', size: 8, type: 'dot', dx: [-6, 8, -6], dy: [-10, 6, -10], dur: 5.2 },
  { id: 'p2', top: '26%', right: '32%', size: 14, type: 'ring', dx: [8, -6, 8], dy: [8, -8, 8], dur: 6.4 },
  { id: 'p3', bottom: '24%', left: '30%', size: 12, type: 'ring', dx: [-8, 6, -8], dy: [6, -10, 6], dur: 5.8 },
  { id: 'p4', bottom: '20%', right: '34%', size: 7, type: 'dot', dx: [6, -8, 6], dy: [-8, 8, -8], dur: 4.9 },
  { id: 'p5', top: '48%', left: '26%', size: 6, type: 'dot', dx: [-5, 7, -5], dy: [5, -7, 5], dur: 6.0 },
];

const bgTextVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction * -50,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.22,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction * 50,
    transition: {
      duration: 0.16,
      ease: 'easeIn',
    },
  }),
};

export default function Hero({ onSelectBrandShelf }) {
  const [[currentIndex, direction], setSlide] = useState([0, 1]);
  const [isPaused, setIsPaused] = useState(false);
  const [sideOffset, setSideOffset] = useState(() => {
    if (typeof window === 'undefined') return 420;
    if (window.innerWidth < 640) return 170;
    if (window.innerWidth < 1024) return 340;
    return 420;
  });
  const wheelLockRef = useRef(0);

  useEffect(() => {
    const updateOffset = () => {
      if (window.innerWidth < 640) setSideOffset(170);
      else if (window.innerWidth < 1024) setSideOffset(340);
      else setSideOffset(420);
    };
    window.addEventListener('resize', updateOffset);
    return () => window.removeEventListener('resize', updateOffset);
  }, []);

  const total = HERO_SLIDES.length;
  const slide = HERO_SLIDES[currentIndex];
  const prevIndex = (currentIndex - 1 + total) % total;
  const nextIndex = (currentIndex + 1) % total;

  const paginate = useCallback(
    (newDirection) => {
      setSlide(([prevIdx]) => {
        const nextIdx = (prevIdx + newDirection + total) % total;
        return [nextIdx, newDirection];
      });
    },
    [total]
  );

  const goToIndex = (targetIdx) => {
    if (targetIdx === currentIndex) {
      onSelectBrandShelf(HERO_SLIDES[targetIdx].shelfId);
      return;
    }
    const dir = targetIdx > currentIndex ? 1 : -1;
    setSlide([targetIdx, dir]);
  };

  // Auto-play every 5 seconds, pausing on hover/drag
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, paginate]);

  // Horizontal wheel / trackpad swipe with 320ms debounce
  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > 30) {
      const now = Date.now();
      if (now - wheelLockRef.current < 320) return;
      wheelLockRef.current = now;
      if (e.deltaX > 0) {
        paginate(1);
      } else {
        paginate(-1);
      }
    }
  };

  const handleDragEnd = (_event, info) => {
    setIsPaused(false);
    if (info.offset.x < -35 || info.velocity.x < -250) {
      paginate(1);
    } else if (info.offset.x > 35 || info.velocity.x > 250) {
      paginate(-1);
    }
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const whatsappDirectUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi Sri 96 Fresh Juice Corner! I'm interested in ordering ${slide.pillLabel}.`
  )}`;

  // 3 simultaneous Coverflow slots: Left (prev), Center (active), Right (next)
  const visibleSlots = [
    { item: HERO_SLIDES[prevIndex], slot: 'prev' },
    { item: HERO_SLIDES[currentIndex], slot: 'active' },
    { item: HERO_SLIDES[nextIndex], slot: 'next' },
  ];

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onWheel={handleWheel}
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 sm:px-6 pt-20 sm:pt-24 pb-8 overflow-hidden select-none"
    >
      {/* Smooth Background Gradient Morph (400ms ease) */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          style={{ background: slide.bgGradient }}
          className="absolute inset-0 pointer-events-none"
        />
      </AnimatePresence>

      {/* Top Headline & Subtitle */}
      <div className="relative z-20 text-center max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <span
              className="inline-block px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase border mb-2.5 backdrop-blur-md bg-white/5"
              style={{
                color: slide.accent,
                borderColor: `${slide.accent}55`,
              }}
            >
              {slide.pillLabel}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
              {slide.headline}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm md:text-base font-medium tracking-widest text-white/70 uppercase">
              {slide.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Center Interactive Coverflow Swipe Stage (no z-index here so mix-blend-screen blends with bgGradient & bgText) */}
      <div className="relative w-full max-w-6xl mx-auto flex-1 flex items-center justify-center my-2 sm:my-4">
        {/* Giant Outlined Parallax Background Typography (z-index: 5, behind all 3 drinks) */}
        <div
          style={{ zIndex: 5 }}
          className="absolute inset-0 -translate-y-4 sm:-translate-y-7 flex items-center justify-center pointer-events-none overflow-hidden opacity-65"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.span
              key={`bg-${slide.id}`}
              custom={direction}
              variants={bgTextVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="text-[22vw] sm:text-[17vw] md:text-[14vw] font-black tracking-[0.08em] leading-none text-outline-hero whitespace-nowrap"
            >
              {slide.bgText}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Ambient Floating Accents behind center product (z-index: 10) */}
        <div
          style={{ zIndex: 10 }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
        >
          {AMBIENT_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              animate={{
                x: p.dx,
                y: p.dy,
                opacity: [0.35, 0.75, 0.35],
                borderColor: slide.accent,
                backgroundColor: p.type === 'dot' ? slide.accent : 'transparent',
              }}
              transition={{
                x: { duration: p.dur, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: p.dur * 1.1, repeat: Infinity, ease: 'easeInOut' },
                opacity: { duration: p.dur * 0.8, repeat: Infinity, ease: 'easeInOut' },
                borderColor: { duration: 0.4 },
                backgroundColor: { duration: 0.4 },
              }}
              style={{
                top: p.top,
                bottom: p.bottom,
                left: p.left,
                right: p.right,
                width: p.size,
                height: p.size,
                borderWidth: p.type === 'ring' ? 2 : 0,
              }}
              className="absolute rounded-full"
            />
          ))}
        </div>

        {/* Pulsing Glow Orb strictly behind the product (z-index: 0) */}
        <motion.div
          animate={{
            backgroundColor: slide.glowColor,
            scale: [1, 1.08, 1],
          }}
          transition={{
            backgroundColor: { duration: 0.4, ease: 'easeInOut' },
            scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{ zIndex: 0 }}
          className="absolute w-[420px] h-[420px] md:w-[520px] md:h-[520px] rounded-full blur-[120px] opacity-55 pointer-events-none"
        />

        {/* Left Glassmorphism Arrow */}
        <button
          onClick={() => paginate(-1)}
          aria-label="Previous drink"
          className="absolute left-1 sm:left-4 z-30 p-2.5 sm:p-3.5 rounded-full backdrop-blur-md bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-all cursor-pointer shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Draggable Coverflow Stage (3 simultaneous drinks) */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragStart={() => setIsPaused(true)}
          onDragEnd={handleDragEnd}
          className="relative w-full max-w-3xl h-[32vh] sm:h-[40vh] md:h-[44vh] flex items-center justify-center cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence initial={false}>
            {visibleSlots.map(({ item, slot }) => {
              const isCenter = slot === 'active';
              const targetX = slot === 'prev' ? -sideOffset : slot === 'next' ? sideOffset : 0;
              const targetY = isCenter ? -14 : 14;
              const targetScale = isCenter ? 1 : 0.62;
              const targetOpacity = isCenter ? 1 : 0.88;
              const targetBlur = 'blur(0px)';
              const targetZ = isCenter ? 30 : 20;

              return (
                <motion.div
                  key={item.id}
                  initial={{
                    x: direction > 0 ? sideOffset * 1.35 : -sideOffset * 1.35,
                    y: 14,
                    scale: 0.5,
                    opacity: 0,
                    filter: 'blur(0px)',
                  }}
                  animate={{
                    x: targetX,
                    y: targetY,
                    scale: targetScale,
                    opacity: targetOpacity,
                    filter: targetBlur,
                    zIndex: targetZ,
                  }}
                  exit={{
                    x: direction > 0 ? -sideOffset * 1.35 : sideOffset * 1.35,
                    y: 14,
                    scale: 0.5,
                    opacity: 0,
                    filter: 'blur(0px)',
                    zIndex: 15,
                  }}
                  transition={coverflowSpring}
                  onClick={() => {
                    if (slot === 'prev') paginate(-1);
                    if (slot === 'next') paginate(1);
                  }}
                  style={{ zIndex: targetZ }}
                  className={`absolute flex flex-col items-center justify-center ${
                    item.image.includes('-Photoroom') ? 'mix-blend-normal' : 'mix-blend-lighten'
                  } ${isCenter ? 'pointer-events-none' : 'cursor-pointer'}`}
                >
                  <motion.img
                    key={isCenter ? `img-active-${currentIndex}` : `img-side-${item.id}`}
                    src={item.image}
                    alt={item.pillLabel}
                    animate={
                      isCenter
                        ? {
                            y: [0, -8, 0],
                            rotate: [-1.2, 1.2, -1.2],
                            scale: [0.96, 1.02, 1],
                          }
                        : { y: 0, rotate: 0, scale: 1 }
                    }
                    transition={
                      isCenter
                        ? {
                            y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
                            rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                            scale: { duration: 0.35, ease: 'easeOut' },
                          }
                        : { duration: 0.25 }
                    }
                    draggable={false}
                    className={`w-auto object-contain select-none pointer-events-none ${
                      isCenter
                        ? 'h-[32vh] sm:h-[42vh] md:h-[48vh] max-h-[460px] md:max-h-[520px] contrast-105 saturate-110 transform-gpu will-change-transform'
                        : 'h-[26vh] sm:h-[34vh] md:h-[40vh] brightness-95'
                    }`}
                  />
                  {isCenter && (
                    <div className="w-48 h-8 rounded-full bg-black/50 blur-xl mt-2 pointer-events-none" />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Right Glassmorphism Arrow */}
        <button
          onClick={() => paginate(1)}
          aria-label="Next drink"
          className="absolute right-1 sm:right-4 z-30 p-2.5 sm:p-3.5 rounded-full backdrop-blur-md bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-all cursor-pointer shadow-lg"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Bottom Brand Pills + CTAs */}
      <div className="relative z-20 w-full max-w-6xl mx-auto flex flex-col items-center gap-4">
        {/* Glassmorphism Brand Pills */}
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl lg:rounded-full px-2.5 py-2 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)]">
          {HERO_SLIDES.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={item.id}
                onClick={() => goToIndex(idx)}
                style={
                  isActive
                    ? {
                      backgroundColor: `${item.accent}24`,
                      borderColor: item.accent,
                      boxShadow: `0 0 18px ${item.accent}66`,
                    }
                    : undefined
                }
                className={`px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold border whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${isActive
                  ? 'text-white scale-[1.03]'
                  : 'bg-transparent border-transparent text-white/65 hover:text-white hover:bg-white/10'
                  }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.accent }}
                />
                <span>{item.pillLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Two CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={scrollToCatalog}
            className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#061310] text-xs sm:text-sm font-extrabold tracking-wider uppercase transition-all shadow-[0_0_24px_rgba(16,185,129,0.35)] hover:shadow-[0_0_32px_rgba(16,185,129,0.55)] cursor-pointer"
          >
            <span>EXPLORE MENU</span>
            <ArrowDown className="w-4 h-4" />
          </button>

          <a
            href={whatsappDirectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full backdrop-blur-md bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/35 hover:border-emerald-400/70 text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-all"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/20 stroke-[2.2]" />
            <span>ORDER VIA WHATSAPP</span>
          </a>
        </div>
      </div>
    </section>
  );
}
