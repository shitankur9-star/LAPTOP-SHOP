import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Trash2, ArrowRight, Plus, Minus } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/utils/formatters';
import { SectionContainer } from '@/components/common/Layout';
import { FALLBACK_LAPTOP_IMAGE } from '@/utils/productData';

export function Cart() {
  const { state, removeItem, updateQuantity, getSubtotal, clearCart } = useCart();

  const items = state.items;
  const tax = getSubtotal() * 0.18;
  const total = getSubtotal() + tax;

  if (items.length === 0) {
    return (
      <SectionContainer>
        <div className="py-24 text-center">
          <div className="w-20 h-20 rounded-full bg-surface-container-low border border-white/[0.08] flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-primary-container" />
          </div>
          <h1 className="font-display text-headline-xl font-bold mb-3 text-primary">
            Your Cart is Empty
          </h1>
          <p className="font-body-lg text-on-surface-variant mb-8 max-w-md mx-auto">
            Explore our chamber-benchmarked rigs or enter the Comparison Arena to select your machine.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/products" className="btn-primary">
              Browse Laptops
            </Link>
            <Link to="/compare" className="btn-outline">
              Open Silicon Arena
            </Link>
          </div>
        </div>
      </SectionContainer>
    );
  }

  return (
    <SectionContainer>
      <div className="py-10">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.06]">
          <div>
            <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
              DEPLOYMENT QUEUE
            </span>
            <h1 className="font-display text-headline-xl font-bold text-primary">
              Shopping Cart
            </h1>
          </div>
          <button type="button" onClick={clearCart} className="btn-secondary btn-sm">
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-surface-container-low/80 border border-white/[0.08] p-5 rounded-xl flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to={`/products/${item.product.id}`}
                  className="w-full sm:w-32 h-24 rounded-lg overflow-hidden bg-surface-container-lowest flex-shrink-0 p-2 flex items-center justify-center"
                >
                  <img
                    src={item.product.images[0] || FALLBACK_LAPTOP_IMAGE}
                    alt={item.product.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                    }}
                    className="max-h-full max-w-full object-contain"
                  />
                </Link>

                <div className="flex-1">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <span className="font-telemetry-badge text-[10px] text-secondary uppercase">
                        {item.product.brand}
                      </span>
                      <Link to={`/products/${item.product.id}`}>
                        <h3 className="font-headline-sm text-[16px] font-bold text-primary hover:text-primary-container transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="font-telemetry-data text-[11px] text-on-surface-variant mt-0.5">
                        Chassis: {item.selectedColor} • Zero-Bloatware Pre-Delivery Included
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="p-2 rounded-lg text-outline hover:text-error hover:bg-error-container/25 transition-colors"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/[0.06]">
                    <div className="flex items-center bg-surface-container-lowest border border-white/[0.08] rounded-lg">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="p-1.5 text-on-surface-variant hover:text-primary"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 font-telemetry-data text-[13px] font-bold text-primary">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1.5 text-on-surface-variant hover:text-primary"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-headline-sm text-[18px] font-bold text-primary-container">
                      {formatPrice(item.product.discountedPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-surface-container-low/85 border border-white/[0.08] p-6 rounded-xl h-fit">
            <h2 className="font-headline-sm text-headline-sm font-bold text-primary mb-5">
              Order Telemetry Summary
            </h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between font-body-md text-on-surface-variant">
                <span>Subtotal</span>
                <span className="font-telemetry-data">{formatPrice(getSubtotal())}</span>
              </div>
              <div className="flex justify-between font-body-md text-on-surface-variant">
                <span>Insured Express Shipping</span>
                <span className="font-telemetry-badge text-primary-container">FREE</span>
              </div>
              <div className="flex justify-between font-body-md text-on-surface-variant">
                <span>GST (18%)</span>
                <span className="font-telemetry-data">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between font-headline-md font-bold pt-3 border-t border-white/[0.08]">
                <span className="text-primary">Total</span>
                <span className="text-primary-container font-mono">{formatPrice(total)}</span>
              </div>
            </div>
            <Link to="/checkout" className="btn-primary w-full py-3">
              Proceed to Secure Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
