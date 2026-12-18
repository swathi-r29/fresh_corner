import React, { useRef } from 'react';
import { Search, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BRAND_CATALOG } from '../data/products';
import ProductCard from './ProductCard';

const CATEGORY_TABS = ['All', 'Energy', 'Hydration', 'Sodas', 'Fresh Juices', 'Snacks'];

function BrandShelf({ shelf, cartMap, onAddToCart }) {
  const rowRef = useRef(null);

  const scrollRow = (direction) => {
    if (!rowRef.current) return;
    const distance = direction === 'left' ? -320 : 320;
    rowRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  return (
    <div id={`shelf-${shelf.id}`} className="scroll-mt-24">
      {/* Shelf Header */}
      <div className="flex items-end justify-between gap-4 mb-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: shelf.accentColor }}
            />
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {shelf.brand}
            </h3>
            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[11px] font-bold text-white/70">
              {shelf.items.length}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-white/50 mt-1">{shelf.tagline}</p>
        </div>

        {/* Desktop Scroll Arrows */}
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => scrollRow('left')}
            aria-label={`Scroll ${shelf.brand} left`}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollRow('right')}
            aria-label={`Scroll ${shelf.brand} right`}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scrollable Shelf */}
      <div
        ref={rowRef}
        className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3"
      >
        {shelf.items.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            brandName={shelf.brand}
            quantityInCart={cartMap[item.id] || 0}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default function CatalogSection({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartItems,
  onAddToCart,
}) {
  const cartMap = cartItems.reduce((acc, item) => {
    acc[item.id] = item.quantity;
    return acc;
  }, {});

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredShelves = BRAND_CATALOG.map((shelf) => {
    const matchesCategory =
      activeCategory === 'All' || shelf.category === activeCategory;

    if (!matchesCategory) return null;

    const matchingItems = shelf.items.filter((item) => {
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        shelf.brand.toLowerCase().includes(normalizedQuery) ||
        (item.badge && item.badge.toLowerCase().includes(normalizedQuery))
      );
    });

    if (matchingItems.length === 0) return null;

    return {
      ...shelf,
      items: matchingItems,
    };
  }).filter(Boolean);

  return (
    <section id="catalog" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Heading + Search + Category Filter Tabs */}
      <div className="flex flex-col gap-6 mb-10 sm:mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-[0.24em] text-emerald-400 uppercase">
              Curated Shelves
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white mt-1">
              Explore Our Menu
            </h2>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-white/45 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Monster, Prime, Mango, Takis..."
              className="w-full bg-white/5 border border-white/15 rounded-full pl-10 pr-9 py-2.5 text-sm text-white placeholder-white/40 focus:outline-none focus:border-emerald-500 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {CATEGORY_TABS.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => onSelectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-500 text-[#061310] shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                    : 'bg-white/5 text-white/75 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Shelves */}
      {filteredShelves.length > 0 ? (
        <div className="flex flex-col gap-12 sm:gap-14">
          {filteredShelves.map((shelf) => (
            <BrandShelf
              key={shelf.id}
              shelf={shelf}
              cartMap={cartMap}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-3xl bg-white/[0.03] border border-white/10">
          <p className="font-display text-xl font-bold text-white">No drinks or snacks found</p>
          <p className="text-sm text-white/55 mt-1">
            Try clearing your search or switching back to &ldquo;All&rdquo; categories.
          </p>
          <button
            onClick={() => {
              onSearchChange('');
              onSelectCategory('All');
            }}
            className="mt-4 px-5 py-2 rounded-full bg-emerald-500 text-[#061310] text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}
