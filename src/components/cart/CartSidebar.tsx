import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import { formatPrice } from '@/utils/formatters';
import { FALLBACK_LAPTOP_IMAGE } from '@/utils/productData';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';

export function CartSidebar() {
  const { state, removeItem, updateQuantity, getSubtotal, closeCart } = useCart();
  const { showToast } = useToast();
  const [promoCode, setPromoCode] = React.useState('');
  const navigate = useNavigate();

  const items = state.items;
  const shipping = 0;
  const tax = getSubtotal() * 0.18;
  const total = getSubtotal() + tax;

  const handlePromoApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    if (promoCode.trim().toUpperCase() === 'ANKURPRO') {
      showToast('Code ANKURPRO Applied', '3-Year Extended Warranty & Mega Tech Fest pricing unlocked.');
    } else {
      showToast('Promo Checked', `Code "${promoCode.trim()}" noted for checkout verification.`);
    }
    setPromoCode('');
  };

  return (
    <AnimatePresence>
      {state.isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            role="presentation"
          />

          <motion.div
            className="fixed right-0 top-0 h-full w-full max-w-md bg-surface-container-low border-l border-primary-container/25 shadow-[0_20px_50px_rgba(0,0,0,0.85)] flex flex-col z-50"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 380 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-outline-variant/30 flex items-center justify-between bg-surface-container-lowest">
              <div className="flex flex-col">
                <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
                  DEPLOYMENT BAY
                </span>
                <h2 className="font-headline-md text-headline-md font-bold text-primary flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-primary-container" />
                  Hardware Cart ({items.reduce((acc, i) => acc + i.quantity, 0)})
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="text-center py-14">
                  <ShoppingBag className="w-14 h-14 text-outline mx-auto mb-5" />
                  <h3 className="font-headline-sm text-headline-sm font-bold text-primary mb-2">
                    Deployment Queue Empty
                  </h3>
                  <p className="font-body-md text-on-surface-variant mb-6">
                    Configure or compare rigs to reserve your zero-bloatware machine.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      className="bg-surface-container p-3.5 rounded-xl border border-white/[0.08] flex gap-3.5"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="w-20 h-16 rounded-lg overflow-hidden bg-surface-container-lowest flex-shrink-0">
                        <img
                          src={item.product.images[0] || FALLBACK_LAPTOP_IMAGE}
                          alt={item.product.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                          }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <div className="min-w-0">
                            <span className="font-telemetry-badge text-[10px] text-secondary">
                              {item.product.brand}
                            </span>
                            <h3 className="font-headline-sm text-[14px] font-bold text-primary truncate">
                              {item.product.name}
                            </h3>
                          </div>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container/30 transition-colors"
                            aria-label={`Remove ${item.product.name} from cart`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="font-telemetry-data text-[11px] text-on-surface-variant mt-0.5">
                          Chassis: {item.selectedColor || item.product.colors[0] || 'Obsidian'}
                        </p>

                        <div className="flex items-center justify-between mt-2.5">
                          <div className="flex items-center bg-surface-container-lowest border border-outline-variant/40 rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                              className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 font-telemetry-data text-[12px] font-bold text-primary">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 text-on-surface-variant hover:text-primary transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="font-telemetry-data text-[14px] font-bold text-primary-container">
                            {formatPrice(item.product.discountedPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 border-t border-outline-variant/30 bg-surface-container-lowest">
              <form onSubmit={handlePromoApply} className="mb-4 flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Promo code (e.g. ANKURPRO)"
                  className="flex-1 input py-2 text-[12px]"
                  aria-label="Promo code"
                />
                <button type="submit" className="btn-secondary px-3 py-2 text-[12px]">
                  Apply
                </button>
              </form>

              <div className="space-y-1.5 mb-5">
                <div className="flex justify-between font-body-sm text-on-surface-variant">
                  <span>Subtotal</span>
                  <span className="font-telemetry-data">{formatPrice(getSubtotal())}</span>
                </div>
                <div className="flex justify-between font-body-sm text-on-surface-variant">
                  <span>Insured Shipping</span>
                  <span className="font-telemetry-badge text-primary-container">
                    {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between font-body-sm text-on-surface-variant">
                  <span>GST (18%)</span>
                  <span className="font-telemetry-data">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between font-headline-sm font-bold pt-2.5 border-t border-outline-variant/30">
                  <span className="text-primary">Total</span>
                  <span className="text-primary-container font-mono">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  closeCart();
                  navigate('/checkout');
                }}
                disabled={items.length === 0}
                className="w-full btn-primary mb-2.5"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={closeCart} className="w-full btn-secondary">
                Continue Exploring
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
