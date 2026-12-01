import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, GitCompareArrows } from 'lucide-react';
import { classNames } from '@/utils/formatters';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCompare } from '@/contexts/CompareContext';
import { useToast } from '@/contexts/ToastContext';
import { getProductTelemetry, FALLBACK_LAPTOP_IMAGE } from '@/utils/productData';
import type { Product } from '@/types/product';

export interface ProductCardProps {
  product: Product;
  size?: 'sm' | 'md' | 'lg';
  showButtons?: boolean;
}

export function ProductCard({ product, size = 'md', showButtons = true }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare } = useCompare();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const telemetry = getProductTelemetry(product);
  const inCompare = isInCompare(product.id);
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1, product.colors[0] || 'Obsidian');
    showToast(
      'Added to Cart',
      `${product.name} (₹${product.discountedPrice.toLocaleString('en-IN')}) reserved with zero-bloatware guarantee.`
    );
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product.id);
    showToast(
      wishlisted ? 'Removed from Wishlist' : 'Saved to Wishlist',
      `${product.name} ${wishlisted ? 'removed from' : 'added to'} your saved rigs.`
    );
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inCompare) {
      addToCompare(product.id);
      showToast('Arena Slot Updated', `${product.name} deployed into Silicon Comparison Arena.`);
    } else {
      navigate('/compare');
    }
  };

  const originalPrice =
    product.originalPrice > product.discountedPrice ? product.originalPrice : undefined;

  return (
    <motion.div
      className={classNames(
        'flex flex-col bg-surface-container-low/90 backdrop-blur-xl rounded-xl p-4 border border-white/[0.08] hover:border-primary-container/40 hover:shadow-[0_0_30px_rgba(0,242,254,0.16)] transition-all relative overflow-hidden group',
        size === 'sm' ? 'min-h-[340px]' : 'min-h-[430px]'
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="absolute -top-12 -right-12 w-28 h-28 bg-primary-container/10 rounded-full blur-2xl pointer-events-none group-hover:bg-primary-container/20 transition-all" />

      {/* Top Telemetry Badge & Quick Controls */}
      <div className="flex items-center justify-between gap-2 mb-2 relative z-10">
        <span className="px-2 py-0.5 rounded bg-primary-container/15 text-primary-container font-telemetry-badge text-[10px] font-semibold uppercase truncate">
          {telemetry.badge}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleCompare}
            className={classNames(
              'p-1.5 rounded-lg transition-colors',
              inCompare
                ? 'bg-primary-container/20 text-primary-container'
                : 'bg-surface-container text-outline hover:text-primary-container hover:bg-surface-container-high'
            )}
            title={inCompare ? 'Open in Comparison Arena' : 'Deploy to Comparison Arena'}
            aria-label="Compare laptop"
          >
            <GitCompareArrows className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleWishlistToggle}
            className={classNames(
              'p-1.5 rounded-lg transition-colors',
              wishlisted
                ? 'bg-secondary-container/40 text-secondary'
                : 'bg-surface-container text-outline hover:text-secondary hover:bg-surface-container-high'
            )}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Product Image */}
      <Link
        to={`/products/${product.id}`}
        className="relative w-full h-44 flex items-center justify-center overflow-hidden my-1 bg-surface-container-lowest/80 rounded-lg group-hover:shadow-[0_0_25px_rgba(0,242,254,0.14)] transition-all"
      >
        <img
          src={product.images[0] || FALLBACK_LAPTOP_IMAGE}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-transparent to-transparent" />
        <div className="absolute bottom-1.5 left-2.5 font-telemetry-badge text-[9px] text-surface-tint">
          {telemetry.chassisColorTag}
        </div>
        {product.discountPercentage > 0 && (
          <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-secondary-container/70 backdrop-blur text-secondary font-telemetry-badge text-[10px]">
            {product.discountPercentage}% OFF
          </div>
        )}
      </Link>

      {/* Brand, Title, Telemetry Summary */}
      <div className="flex flex-col gap-0.5 mt-2">
        <div className="flex items-center gap-1.5">
          <span className="font-telemetry-badge text-[10px] text-secondary uppercase">
            {product.brand}
          </span>
          <span className="text-outline text-xs">•</span>
          <span className="font-telemetry-data text-[11px] text-on-surface-variant">
            {telemetry.releaseTag}
          </span>
        </div>
        <Link
          to={`/products/${product.id}`}
          className="font-headline-sm text-[16px] text-primary font-bold truncate hover:text-primary-container transition-colors"
        >
          {product.name}
        </Link>
        <p className="font-body-sm text-[12px] text-on-surface-variant truncate">
          {telemetry.shortSpecs}
        </p>
      </div>

      {/* Rating & Tier Strip */}
      <div className="flex items-center justify-between mt-2.5 bg-surface-container-lowest/50 px-2.5 py-1 rounded">
        <div className="flex items-center gap-1">
          <span
            className="material-symbols-outlined text-surface-tint text-[14px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            star
          </span>
          <span className="font-telemetry-data text-[12px] font-bold text-on-surface">
            {product.rating}
          </span>
          <span className="font-telemetry-badge text-[10px] text-outline">
            ({product.reviewCount})
          </span>
        </div>
        <span className="font-telemetry-badge text-[10px] text-primary-container">
          {telemetry.tierLabel}
        </span>
      </div>

      {/* Pricing Stack */}
      <div className="mt-3 flex flex-col">
        <div className="flex items-baseline gap-2">
          <span className="font-headline-sm text-[19px] text-primary font-bold">
            ₹{product.discountedPrice.toLocaleString('en-IN')}
          </span>
          {originalPrice && (
            <span className="font-body-sm text-[12px] text-outline line-through">
              ₹{originalPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        <span className="font-telemetry-data text-[11px] text-surface-tint truncate">
          {telemetry.emiText}
        </span>
      </div>

      {/* Actions */}
      {showButtons && (
        <div className="mt-auto pt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="bg-gradient-to-r from-primary-container to-surface-tint hover:shadow-[0_0_20px_rgba(0,242,254,0.35)] text-on-primary-fixed font-label-action text-[12px] py-2 rounded font-bold transition-all flex items-center justify-center gap-1.5"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add to Cart
          </button>
          <Link
            to={`/products/${product.id}`}
            className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-action text-[12px] py-2 rounded transition-all text-center border border-white/[0.06]"
          >
            Inspect Specs
          </Link>
        </div>
      )}
    </motion.div>
  );
}

export interface MiniProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    category?: string;
  };
}

export function MiniProductCard({ product }: MiniProductCardProps) {
  return (
    <div className="flex items-center gap-3 p-3 bg-surface-container rounded-xl border border-white/[0.08]">
      <img
        src={product.image || FALLBACK_LAPTOP_IMAGE}
        alt={product.name}
        onError={(e) => {
          e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
        }}
        className="w-20 h-16 object-cover rounded-lg"
      />
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <span className="font-headline-sm text-[14px] font-medium text-primary truncate">
          {product.name}
        </span>
        <span className="font-telemetry-data text-[13px] font-bold text-primary-container">
          ₹{product.price.toLocaleString('en-IN')}
        </span>
      </div>
    </div>
  );
}
