import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Trash2, ArrowRight, Plus, Minus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { formatPrice } from '@/utils/formatters';
import { SectionContainer } from '@/components/common/Layout';

export function Cart() {
  const { state, removeItem, updateQuantity, getSubtotal, getDiscount, clearCart } = useCart();
  const [promoCode, setPromoCode] = React.useState('');
  const reducedMotion = useReducedMotion();

  const items = state.items;
  const shipping = items.length > 0 ? 0 : 0;
  const tax = getSubtotal() * 0.18;
  const total = getSubtotal() + tax;

  const handlePromoApply = () => {
    if (promoCode.trim()) {
      // Promo code validation would go here
      setPromoCode('');
    }
  };

  if (items.length === 0) {
    return (
      <SectionContainer>
        <div className="py-24 text-center">
          <motion.div
            className="w-24 h-24 rounded-full bg-background-tertiary flex items-center justify-center mx-auto mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <ShoppingCart className="w-12 h-12 text-text-muted" />
          </motion.div>
          <h1 className="font-display text-display-md font-bold mb-4 text-text-primary">
            Your Cart is Empty
          </h1>
          <p className="text-body-lg text-text-secondary mb-8 max-w-md mx-auto">
            Add some amazing laptops to your cart and they'll appear here.
          </p>
          <Link to="/products" className="btn btn-primary" aria-label="Browse products">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Start Shopping
          </Link>
        </div>
      </SectionContainer>
    );
  }

  return (
    <SectionContainer>
      <div className="py-8">
        <h1 className="font-display text-display-lg font-bold mb-8 text-text-primary">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="glass p-6 rounded-2xl border border-border flex gap-4"
              >
                <Link to={`/products/${item.product.id}`} className="w-32 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.product.images[0] || '/images/placeholder.jpg'}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <span className="text-body-sm text-text-muted">{item.product.brand}</span>
                      <Link to={`/products/${item.product.id}`}>
                        <h3 className="font-medium text-text-primary hover:text-primary-400 transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      aria-label={`Remove ${item.product.name} from cart`}
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {item.selectedColor && (
                    <p className="text-body-sm text-text-secondary mt-1">
                      Color: {item.selectedColor}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-border rounded-xl">
                      <button
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 py-2 text-body font-medium text-text-primary">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <button
                      onClick={() => clearCart()}
                      className="text-body-sm text-text-muted hover:text-red-400 transition-colors"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex flex-col">
                    <span className="text-heading-md font-bold text-text-primary">
                      {formatPrice(item.product.discountedPrice * item.quantity)}
                    </span>
                    {item.product.originalPrice && item.product.originalPrice > item.product.discountedPrice && (
                      <span className="text-body-sm text-text-muted line-through">
                        {formatPrice(item.product.originalPrice * item.quantity)}
                      </span>
                    )}
                  </div>
                  {item.product.discountPercentage > 0 && (
                    <span className="badge badge-success mt-2 text-caption">
                      Save {item.product.discountPercentage}%
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="glass p-6 rounded-2xl border border-border sticky top-24">
              <h2 className="text-heading-md font-bold mb-6 text-text-primary">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-body text-text-secondary">
                  <span>Subtotal</span>
                  <span>{formatPrice(getSubtotal())}</span>
                </div>
                <div className="flex justify-between text-body text-text-secondary">
                  <span>Shipping</span>
                  <span className="text-green-400">FREE</span>
                </div>
                <div className="flex justify-between text-body text-text-secondary">
                  <span>Tax (18%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-heading-md font-bold pt-4 border-t border-border">
                  <span className="text-text-primary">Total</span>
                  <span className="text-text-primary">{formatPrice(getSubtotal() + tax)}</span>
                </div>
              </div>

              <button
                onClick={() => (window.location.href = '/checkout')}
                className="w-full btn btn-primary mb-4"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>

              <Link to="/products" className="w-full btn btn-secondary text-center">
                Continue Shopping
              </Link>

              <div className="mt-8 p-4 bg-background-tertiary rounded-xl text-body-sm text-text-secondary">
                <p className="font-medium text-text-primary mb-2">Promo Code</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-3 py-2 bg-background-tertiary border border-border rounded-lg text-text-primary text-body-sm focus:outline-none focus:border-primary-500"
                    aria-label="Promo code"
                  />
                  <button onClick={handlePromoApply} className="btn btn-secondary" disabled={!promoCode}>
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}