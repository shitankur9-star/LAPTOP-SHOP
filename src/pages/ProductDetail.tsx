import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, GitCompareArrows, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCompare } from '@/contexts/CompareContext';
import { useToast } from '@/contexts/ToastContext';
import { SectionContainer } from '@/components/common/Layout';
import {
  products,
  getProductById,
  getProductTelemetry,
  FALLBACK_LAPTOP_IMAGE,
} from '@/utils/productData';
import { formatPrice } from '@/utils/formatters';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const { addToCompare, isInCompare } = useCompare();
  const { showToast } = useToast();

  const product = (id ? getProductById(id) : undefined) || products[0];
  const telemetry = getProductTelemetry(product);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Obsidian');
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  const wishlisted = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);

  const handleAddToCart = () => {
    addItem(product, 1, selectedColor);
    showToast(
      'Added to Cart',
      `${product.name} (${formatPrice(product.discountedPrice)}) reserved with zero-bloatware guarantee.`
    );
  };

  const handleCompare = () => {
    if (!inCompare) {
      addToCompare(product.id);
      showToast('Arena Slot Updated', `${product.name} loaded into Silicon Comparison Arena.`);
    }
    navigate('/compare');
  };

  return (
    <SectionContainer>
      <div className="py-8 lg:py-12">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 font-telemetry-badge text-[10px] text-outline uppercase tracking-widest">
            <Link to="/products" className="hover:text-primary flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              All Laptops
            </Link>
            <span>/</span>
            <span className="text-secondary">{product.brand}</span>
            <span>/</span>
            <span className="text-primary-container">{product.name}</span>
          </div>
          <span className="telemetry-chip-cyan">{telemetry.badge}</span>
        </div>

        {/* Main Showcase Grid */}
        <div className="grid lg:grid-cols-12 gap-8 mb-14">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative bg-surface-container-lowest/90 border border-white/[0.08] rounded-xl h-80 sm:h-[420px] flex items-center justify-center p-6 overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,242,254,0.12),transparent_65%)] pointer-events-none" />
              <img
                src={product.images[selectedImageIdx] || FALLBACK_LAPTOP_IMAGE}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                }}
                className="relative max-h-full max-w-full object-contain"
              />
              <div className="absolute bottom-3 left-4 font-telemetry-badge text-[10px] text-surface-tint">
                {telemetry.chassisColorTag}
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-20 h-16 rounded-lg overflow-hidden border bg-surface-container-lowest p-1 transition-all ${
                      selectedImageIdx === idx
                        ? 'border-primary-container shadow-[0_0_15px_rgba(0,242,254,0.3)]'
                        : 'border-white/[0.08] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                      }}
                      className="w-full h-full object-cover rounded"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Spec Summary & Purchase Box */}
          <div className="lg:col-span-6 flex flex-col bg-surface-container-low/80 backdrop-blur-xl border border-white/[0.08] rounded-xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-telemetry-badge text-[11px] text-secondary uppercase">
                {telemetry.chassisLabel}
              </span>
              <span className="text-outline">•</span>
              <span className="font-telemetry-data text-[11px] text-on-surface-variant">
                {telemetry.releaseTag}
              </span>
            </div>

            <h1 className="font-display text-headline-xl-mobile sm:text-headline-lg font-bold text-primary mb-2">
              {product.name}
            </h1>
            <p className="font-body-md text-on-surface-variant mb-5">{product.description}</p>

            {/* Rating Bar */}
            <div className="flex items-center justify-between bg-surface-container-lowest/70 px-3.5 py-2 rounded-lg mb-5 border border-white/[0.05]">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-primary-container text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
                <span className="font-telemetry-data text-[13px] font-bold text-primary">
                  {product.rating}
                </span>
                <span className="font-telemetry-badge text-[10px] text-outline">
                  ({product.reviewCount} showroom logs)
                </span>
              </div>
              <span className="telemetry-chip-violet">{telemetry.tierLabel}</span>
            </div>

            {/* Price Stack */}
            <div className="mb-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-headline-xl font-bold text-primary">
                  {formatPrice(product.discountedPrice)}
                </span>
                {product.originalPrice > product.discountedPrice && (
                  <span className="font-body-lg text-outline line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="telemetry-chip-violet">{product.discountPercentage}% OFF</span>
                )}
              </div>
              <span className="font-telemetry-data text-[12px] text-surface-tint mt-1 block">
                {telemetry.emiText}
              </span>
            </div>

            {/* Chassis Finish Selector */}
            <div className="mb-6">
              <span className="font-telemetry-badge text-[10px] text-outline uppercase tracking-wider block mb-2">
                Chassis Finish
              </span>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`px-3.5 py-1.5 rounded-lg font-telemetry-data text-[12px] border transition-all ${
                      selectedColor === color
                        ? 'bg-primary-container/15 border-primary-container text-primary-container'
                        : 'bg-surface-container-lowest border-white/[0.08] text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Key Telemetry Chips */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-lg bg-surface-container-lowest/70 border border-white/[0.06]">
                <span className="font-telemetry-badge text-[9px] text-outline uppercase">
                  Cinebench R23
                </span>
                <p className="font-telemetry-data text-[14px] text-primary-container font-bold">
                  {telemetry.cinebenchR23.toLocaleString('en-IN')} pts
                </p>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-lowest/70 border border-white/[0.06]">
                <span className="font-telemetry-badge text-[9px] text-outline uppercase">
                  3DMark Time Spy GPU
                </span>
                <p className="font-telemetry-data text-[14px] text-secondary font-bold">
                  {telemetry.timeSpyGpu.toLocaleString('en-IN')} pts
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-auto">
              <button type="button" onClick={handleAddToCart} className="btn-primary py-3">
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>
              <button type="button" onClick={handleCompare} className="btn-outline py-3">
                <GitCompareArrows className="w-4 h-4" />
                {inCompare ? 'View in Arena' : 'Compare in Arena'}
              </button>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.06]">
              <button
                type="button"
                onClick={() => toggleItem(product.id)}
                className="inline-flex items-center gap-1.5 font-telemetry-data text-[12px] text-on-surface-variant hover:text-secondary transition-colors"
              >
                <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
                {wishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
              </button>
              <span className="inline-flex items-center gap-1.5 font-telemetry-badge text-[10px] text-primary-container">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {telemetry.thermalPaste} Included Free
              </span>
            </div>
          </div>
        </div>

        {/* Full Telemetry Specification Table */}
        <div className="bg-surface-container-low/80 backdrop-blur-xl border border-white/[0.08] rounded-xl overflow-hidden">
          <div className="px-6 py-4 bg-surface-container-high/60 border-b border-white/[0.06] flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm font-bold text-primary">
              Full Laboratory Specifications
            </h2>
            <span className="telemetry-chip-cyan">CHAMBER VERIFIED</span>
          </div>
          <div className="divide-y divide-white/[0.05]">
            {Object.entries(product.specifications).map(([key, val]) => (
              <div key={key} className="grid grid-cols-1 sm:grid-cols-12 px-6 py-3.5 gap-2">
                <span className="sm:col-span-4 font-telemetry-badge text-[11px] text-outline uppercase">
                  {key}
                </span>
                <span className="sm:col-span-8 font-telemetry-data text-[13px] text-on-surface">
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
