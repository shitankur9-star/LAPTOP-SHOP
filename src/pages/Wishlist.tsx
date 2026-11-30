import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { useWishlist } from '@/contexts/WishlistContext';
import { useCart } from '@/contexts/CartContext';
import { SectionContainer } from '@/components/common/Layout';
import { formatPrice } from '@/utils/formatters';

import { products as catalogProducts } from '@/utils/productData';


export function Wishlist() {
  const { items, removeItem, clearWishlist } = useWishlist();
  const { addItem } = useCart();

  const wishlistItems = catalogProducts.filter((product) => items.includes(product.id));

  const handleAddToCart = (product: (typeof catalogProducts)[number]) => {
    addItem(product, 1, product.colors[0] ?? 'Default');
  };

  if (wishlistItems.length === 0) {
    return (
      <SectionContainer>
        <div className="py-24 text-center">
          <motion.div
            className="w-24 h-24 rounded-full bg-background-tertiary flex items-center justify-center mx-auto mb-8"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <Heart className="w-12 h-12 text-text-muted" />
          </motion.div>
          <h1 className="font-display text-display-md font-bold mb-4 text-text-primary">
            Your Wishlist is Empty
          </h1>
          <p className="text-body-lg text-text-secondary mb-8 max-w-md mx-auto">
            Save items you love and they'll appear here for easy access.
          </p>
          <Link to="/products" className="btn btn-primary">
            <Heart className="w-5 h-5 mr-2" />
            Browse Products
          </Link>
        </div>
      </SectionContainer>
    );
  }

  return (
    <SectionContainer>
      <div className="py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-display-lg font-bold text-text-primary">
            My Wishlist
          </h1>
          {wishlistItems.length > 1 && (
            <button
              onClick={clearWishlist}
              className="text-body-sm text-primary-400 hover:text-primary-300 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((product) => (
            <motion.div
              key={product.id}
              className="glass flex flex-col overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  loading="lazy"
                />
                {product.discountPercentage > 0 && (
                  <span className="absolute top-4 left-4 badge badge-secondary backdrop-blur px-3 py-1">
                    <Heart className="w-3 h-3 mr-1" />
                    {product.discountPercentage}% OFF
                  </span>
                )}
                {!product.inStock && (
                  <span className="absolute top-4 left-4 badge badge-danger backdrop-blur px-3 py-1">
                    Out of Stock
                  </span>
                )}
                <button
                  onClick={() => removeItem(product.id)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-background-secondary/80 backdrop-blur text-text-secondary hover:text-red-400 hover:bg-red-500/10 transition-all"
                  aria-label={`Remove ${product.name} from wishlist`}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <div className="flex justify-between items-start">
                  <span className="text-body-sm text-text-muted">{product.brand}</span>
                </div>
                <Link to={`/products/${product.id}`}>
                  <h3 className="font-medium text-text-primary hover:text-primary-400 transition-colors mt-1 mb-3 line-clamp-1">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-baseline gap-1 mt-auto">
                  <span className="text-heading-md font-bold text-text-primary">
                    ₹{product.discountedPrice.toLocaleString('en-IN')}
                  </span>
                  {product.originalPrice > product.discountedPrice && (
                    <span className="text-body-sm text-text-muted line-through">
                      ₹{product.originalPrice.toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                <div className="flex gap-3 mt-4 pt-4 border-t border-border">
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                    className="flex-1 btn btn-primary"
                  >
                    <ShoppingCart className="w-4 h-4 mr-1" />
                    Add to Cart
                  </button>
                  <Link
                    to={`/products/${product.id}`}
                    className="flex-1 btn btn-outline text-center text-body-sm"
                  >
                    Details <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}