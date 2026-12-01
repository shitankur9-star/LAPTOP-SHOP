import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ShoppingCart } from 'lucide-react';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import { SectionContainer } from '@/components/common/Layout';
import { products, FALLBACK_LAPTOP_IMAGE } from '@/utils/productData';
import { formatPrice } from '@/utils/formatters';
import type { Product } from '@/types/product';

export function Wishlist() {
  const { items, removeItem, clearWishlist } = useWishlist();
  const { addItem } = useCart();
  const { showToast } = useToast();

  const wishlistItems = products.filter((p) => items.includes(p.id));

  const handleAddToCart = (product: Product) => {
    addItem(product, 1, product.colors[0] || 'Obsidian');
    showToast('Added to Cart', `${product.name} moved to deployment queue.`);
  };

  if (wishlistItems.length === 0) {
    return (
      <SectionContainer>
        <div className="py-24 text-center">
          <div className="w-20 h-20 rounded-full bg-surface-container-low border border-white/[0.08] flex items-center justify-center mx-auto mb-6">
            <Heart className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="font-display text-headline-xl font-bold mb-3 text-primary">
            Your Wishlist is Empty
          </h1>
          <p className="font-body-lg text-on-surface-variant mb-8 max-w-md mx-auto">
            Bookmark rigs from the showroom or Comparison Arena to track configurations here.
          </p>
          <Link to="/products" className="btn-primary">
            Browse Hardware Fleet
          </Link>
        </div>
      </SectionContainer>
    );
  }

  return (
    <SectionContainer>
      <div className="py-10">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.06]">
          <div>
            <span className="font-telemetry-badge text-[10px] text-secondary uppercase tracking-widest">
              SAVED CONFIGURATIONS
            </span>
            <h1 className="font-display text-headline-xl font-bold text-primary">
              Saved Hardware ({wishlistItems.length})
            </h1>
          </div>
          {wishlistItems.length > 1 && (
            <button type="button" onClick={clearWishlist} className="btn-secondary btn-sm">
              Clear All
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product) => (
            <div
              key={product.id}
              className="bg-surface-container-low/85 border border-white/[0.08] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="relative h-48 bg-surface-container-lowest p-4 flex items-center justify-center">
                <img
                  src={product.images[0] || FALLBACK_LAPTOP_IMAGE}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                  }}
                  className="max-h-full max-w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => removeItem(product.id)}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-surface-container text-outline hover:text-error transition-colors"
                  aria-label={`Remove ${product.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="font-telemetry-badge text-[10px] text-secondary uppercase">
                  {product.brand}
                </span>
                <Link
                  to={`/products/${product.id}`}
                  className="font-headline-sm text-[16px] font-bold text-primary hover:text-primary-container transition-colors mt-0.5"
                >
                  {product.name}
                </Link>
                <p className="font-telemetry-data text-[12px] text-on-surface-variant mt-1 mb-4">
                  {product.processor} • {product.graphics}
                </p>
                <div className="mt-auto flex items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
                  <span className="font-headline-sm text-[18px] font-bold text-primary-container">
                    {formatPrice(product.discountedPrice)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    className="btn-primary btn-sm"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
