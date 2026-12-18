import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from 'lucide-react';
import { SHOP_CONFIG } from '../data/products';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) {
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSendWhatsApp = () => {
    if (cartItems.length === 0) return;

    const lines = cartItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.volume}) × ${item.quantity} = ₹${
          item.price * item.quantity
        }`
    );

    const message = [
      `Hello *${SHOP_CONFIG.name} ${SHOP_CONFIG.subtitle}*!`,
      `I would like to order:`,
      '',
      ...lines,
      '',
      `*Total: ₹${totalAmount}*`,
      '',
      `Please confirm availability & pickup/delivery time.`,
    ].join('\n');

    const url = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-Out Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#081a15] border-l border-white/10 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-emerald-400" />
                <h3 className="font-display text-lg font-extrabold text-white">
                  Your Order ({totalCount})
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {cartItems.length > 0 && (
                  <button
                    onClick={onClearCart}
                    className="text-xs text-white/50 hover:text-red-400 transition-colors cursor-pointer px-2 py-1"
                  >
                    Clear
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close cart drawer"
                  className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-white/35" />
                  </div>
                  <p className="font-display text-lg font-bold text-white">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-white/50 mt-1 max-w-xs">
                    Add fresh juices, Monster Energy, Prime Hydration, or imported snacks from the menu.
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/90">
                        {item.brand}
                      </p>
                      <h4 className="font-display text-sm font-bold text-white truncate">
                        {item.name}
                      </h4>
                      <p className="text-xs text-white/50 mt-0.5">
                        ₹{item.price} × {item.quantity} ={' '}
                        <span className="text-white font-semibold">
                          ₹{item.price * item.quantity}
                        </span>
                      </p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="ml-1 p-1.5 rounded-full text-white/40 hover:text-red-400 hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t border-white/10 bg-[#061310]/90 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/65 font-medium">Total Amount</span>
                  <span className="font-display text-2xl font-black text-white">
                    <span className="text-emerald-400 mr-0.5">₹</span>
                    {totalAmount}
                  </span>
                </div>

                <button
                  onClick={handleSendWhatsApp}
                  className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#061310] text-sm font-extrabold tracking-wide flex items-center justify-center gap-2 transition-all shadow-[0_0_24px_rgba(16,185,129,0.4)] cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 stroke-[2.5]" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
