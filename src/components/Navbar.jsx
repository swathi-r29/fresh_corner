import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, X, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', target: 'home', category: 'All' },
  { label: 'Energy', target: 'catalog', category: 'Energy' },
  { label: 'Hydration', target: 'catalog', category: 'Hydration' },
  { label: 'Sodas', target: 'catalog', category: 'Sodas' },
  { label: 'Fresh Juices', target: 'catalog', category: 'Fresh Juices' },
  { label: 'Snacks', target: 'catalog', category: 'Snacks' },
];

export default function Navbar({
  cartCount,
  onOpenCart,
  searchQuery,
  onSearchChange,
  onSelectCategory,
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [badgeBounce, setBadgeBounce] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (cartCount > 0) {
      setBadgeBounce(true);
      const timer = setTimeout(() => setBadgeBounce(false), 380);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);
    if (link.target === 'home') {
      onSelectCategory('All');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onSelectCategory(link.category);
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchInput = (e) => {
    const val = e.target.value;
    onSearchChange(val);
    if (val.trim().length > 0) {
      const el = document.getElementById('catalog');
      if (el && window.scrollY < el.offsetTop - 250) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header className="fixed top-3 sm:top-4 left-3 right-3 sm:left-6 sm:right-6 z-40 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-6xl mx-auto px-5 sm:px-7 h-14 sm:h-16 rounded-full flex items-center justify-between gap-4 transition-all duration-300 border ${
          scrolled
            ? 'bg-black/65 backdrop-blur-xl border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.55)]'
            : 'bg-black/30 backdrop-blur-xl border-white/10 shadow-[0_8px_28px_rgba(0,0,0,0.35)]'
        }`}
      >
        {/* Left: Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick({ target: 'home', category: 'All' });
          }}
          className="flex flex-col leading-none group shrink-0"
        >
          <span className="font-display text-xl sm:text-2xl font-black tracking-wider text-white group-hover:text-emerald-400 transition-colors">
            SRI 96
          </span>
          <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.22em] text-emerald-400/90 uppercase mt-0.5">
            FRESH JUICE CORNER
          </span>
        </a>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link)}
              className="text-sm font-medium text-white/75 hover:text-white transition-colors relative py-1 cursor-pointer group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-500 rounded-full transition-all duration-200 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Right: Search, Cart, Order Now */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Expandable Quick Search */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 180, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="overflow-hidden hidden sm:block"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchInput}
                  placeholder="Search drinks..."
                  autoFocus
                  className="w-full bg-white/10 border border-white/15 rounded-full px-3.5 py-1.5 text-xs text-white placeholder-white/45 focus:outline-none focus:border-emerald-500"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle quick search"
            className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {searchOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Search className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>

          {/* Cart Icon + Badge */}
          <motion.button
            onClick={onOpenCart}
            animate={badgeBounce ? { scale: [1, 1.18, 1] } : { scale: 1 }}
            transition={{ duration: 0.3 }}
            aria-label="Open shopping cart"
            className="relative p-2 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-emerald-500 text-[#061310] text-[10px] font-extrabold flex items-center justify-center shadow-lg"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          {/* Solid Green Order Now Pill */}
          <button
            onClick={onOpenCart}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#061310] text-xs font-bold tracking-wide transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)] cursor-pointer"
          >
            Order Now
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-white/10 bg-[#061310]/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              <div className="mb-2 sm:hidden">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchInput}
                  placeholder="Search Monster, Prime, Mango Shake..."
                  className="w-full bg-white/10 border border-white/15 rounded-full px-4 py-2 text-sm text-white placeholder-white/45 focus:outline-none focus:border-emerald-500"
                />
              </div>
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCart();
                }}
                className="mt-2 w-full py-2.5 rounded-full bg-emerald-500 text-[#061310] text-sm font-bold text-center cursor-pointer"
              >
                Order Now ({cartCount})
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
