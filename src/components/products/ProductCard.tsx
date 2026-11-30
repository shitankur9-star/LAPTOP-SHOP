import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, ArrowRight } from 'lucide-react';
import { classNames } from '@/utils/formatters';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import type { Product } from '@/types/product';

export interface ProductCardProps {
  product: Product;
  size?: 'sm' | 'md' | 'lg';
  showButtons?: boolean;
}

export function ProductCard({ product, size = 'md', showButtons = true }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product, 1, product.colors[0] || 'default');
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleItem(product.id);
  };

  const sizeClasses = {
    sm: 'h-[280px]',
    md: 'h-[450px]',
    lg: 'h-[520px]',
  };

  const originalPrice = product.originalPrice > product.discountedPrice
    ? product.originalPrice
    : undefined;

  return (
    <motion.div
      className={classNames(
        'card group flex flex-col overflow-hidden',
        sizeClasses[size],
        showButtons ? 'cursor-pointer' : ''
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -8 }}
    >
      <div className="relative flex-1 overflow-hidden bg-background-tertiary">
        <img
          src={product.images[0] || '/images/placeholder.jpg'}
          alt={product.name}
          className="w-full h-full object-cover product-image transition-all duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        {product.discountPercentage > 0 && (
          <span className="absolute top-4 left-4 badge badge-secondary backdrop-blur px-3 py-1">
            {product.discountPercentage}% OFF
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-4 left-4 badge badge-danger backdrop-blur px-3 py-1">
            Out of Stock
          </span>
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleAddToCart}
            className="btn btn-primary px-8 py-4 whitespace-nowrap"
            aria-label={`Add ${product.name} to cart`}
            disabled={!product.inStock}
          >
            Add to Cart
            <ShoppingCart className="w-5 h-5 ml-2" />
          </button>
        </div>
        <button
          onClick={handleWishlistToggle}
          className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 backdrop-blur text-text-secondary hover:text-primary-400 hover:bg-primary-500/20 transition-all z-10"
          aria-label={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className="w-5 h-5" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" />
        </button>
      </div>
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex justify-between items-start">
          <span className="text-body-sm font-medium text-text-muted">{product.brand}</span>
          {product.discountPercentage > 0 && originalPrice && (
            <span className="text-body-sm text-red-500 font-medium">
              {product.discountPercentage}% off
            </span>
          )}
        </div>
        <Link to={`/products/${product.id}`} className="text-text-primary font-medium hover:text-primary-400 transition-colors line-clamp-1">
          {product.name}
        </Link>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-baseline gap-1">
            <span className="text-heading-md font-bold text-text-primary">
              ₹{product.discountedPrice.toLocaleString('en-IN')}
            </span>
            {originalPrice && (
              <span className="text-body-sm text-text-muted line-through">
                ₹{originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            <span className="text-body-sm text-yellow-400">{product.rating.toFixed(1)}</span>
            <span className="text-body-xs text-text-muted">({product.reviewCount})</span>
          </div>
        </div>
        {showButtons && (
          <div className="mt-4 flex gap-3">
            <button
              onClick={handleAddToCart}
              className="flex-1 btn btn-primary"
              disabled={!product.inStock}
              aria-label={`Add ${product.name} to cart`}
            >
              Add to Cart
            </button>
            <Link
              to={`/products/${product.id}`}
              className="flex-1 btn btn-outline text-center text-body-sm"
              aria-label={`View details for ${product.name}`}
            >
              Details <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        )}
      </div>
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
    <div className="flex items-center gap-3 p-3 bg-background-tertiary rounded-xl border border-border">
      <img
        src={product.image}
        alt={product.name}
        className="w-20 h-20 object-cover rounded-lg"
      />
      <div className="flex-1 flex flex-col justify-between">
        <span className="text-body-sm font-medium text-text-primary line-clamp-1">{product.name}</span>
        <div className="flex justify-between items-baseline">
          <span className="text-body font-bold text-text-primary">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <span className="text-body-sm text-text-muted">{product.category || ''}</span>
        </div>
      </div>
    </div>
  );
}