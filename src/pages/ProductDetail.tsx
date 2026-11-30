import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ShoppingCart, Heart, Share, Tag, Info, Star } from 'lucide-react';
import { classNames } from '@/utils/formatters';
import { useCart } from '@/contexts/CartContext';
import { useWishlist } from '@/contexts/WishlistContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionContainer } from '@/components/common/Layout';
import { products } from '@/utils/productData';

interface ProductData {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  discountPercentage: number;
  images: string[];
  specs: { [key: string]: string };
  rating: number;
  reviewCount: number;
  inStock: boolean;
}

const mockProducts: ProductData[] = [
  {
    id: 'asus-rog-strix-g16-2024',
    name: 'ROG Strix G16',
    brand: 'ASUS',
    price: 219990,
    originalPrice: 249990,
    discountPercentage: 12,
    images: [
      '/images/asus-rog-strix-g16.jpg',
      '/images/asus-rog-strix-g16.jpg',
    ],
    specs: {
      'Processor': 'Intel Core i9-14900HX',
      'RAM': '32GB DDR5',
      'Storage': '2TB SSD',
      'Graphics': 'NVIDIA RTX 4080',
    },
    rating: 4.8,
    reviewCount: 234,
    inStock: true,
  },
  {
    id: 'asus-tuf-gaming-f15-2024',
    name: 'TUF Gaming F15',
    brand: 'ASUS',
    price: 94990,
    originalPrice: 109990,
    discountPercentage: 13,
    images: [
      '/images/asus-tuf-gaming-f15.jpg',
    ],
    specs: {
      'Processor': 'Intel Core i7-13650HX',
      'RAM': '16GB DDR5',
      'Storage': '1TB SSD',
      'Graphics': 'NVIDIA RTX 4060',
    },
    rating: 4.5,
    reviewCount: 567,
    inStock: true,
  },
  {
    id: 'hp-pavilion-15-eg3000',
    name: 'Pavilion 15',
    brand: 'HP',
    price: 58990,
    originalPrice: 67990,
    discountPercentage: 13,
    images: [
      '/images/hp-pavilion-15.jpg',
    ],
    specs: {
      'Processor': 'Intel Core i5-1335U',
      'RAM': '16GB DDR4',
      'Storage': '512GB SSD',
      'Graphics': 'Intel Iris Xe',
    },
    rating: 4.3,
    reviewCount: 892,
    inStock: true,
  },
];

const specs = [
  { label: 'Brand', value: 'ASUS' },
  { label: 'Model', value: 'ROG Strix G16' },
  { label: 'Processor', value: 'Intel Core i9-14900HX' },
  { label: 'RAM', value: '32GB DDR5' },
  { label: 'Storage', value: '2TB SSD' },
  { label: 'Graphics', value: 'NVIDIA RTX 4080' },
  { label: 'Display', value: '16-inch QHD+ 240Hz' },
  { label: 'Operating System', value: 'Windows 11 Home' },
  { label: 'Weight', value: '2.5 kg' },
  { label: 'Battery Life', value: 'Up to 8 hours' },
  { label: 'Ports', value: '2x USB 3.2, 2x USB-C, HDMI 2.1, RJ45' },
  { label: 'Keyboard', value: 'Backlit, per-key RGB' },
];

const reviews = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    rating: 5,
    title: 'Excellent Gaming Laptop',
    comment: 'This laptop is a beast! Handles all my games at ultra settings. The RGB keyboard is amazing and the display is beautiful.',
    date: '2024-01-15',
    verified: true,
  },
  {
    id: '2',
    name: 'Priya Sharma',
    rating: 4,
    title: 'Great Performance',
    comment: 'Very fast and smooth. The build quality is premium. Only complaint is the weight, but for gaming it\'s expected.',
    date: '2024-02-01',
    verified: true,
  },
];

export function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();
  const { toggleItem, isInWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');
  const reducedMotion = useReducedMotion();

  const product = mockProducts.find(p => p.id === id) || mockProducts[0];

  const handleAddToCart = () => {
    const cartProduct = products.find((item) => item.id === product.id);
    if (cartProduct) addItem(cartProduct, quantity, cartProduct.colors[0] ?? 'Default');
  };

  const handleWishlistToggle = () => {
    toggleItem(product.id);
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <SectionContainer>
      <div className="py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-body-sm text-text-muted mb-8">
          <Link to="/" className="hover:text-text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-text-primary transition-colors">Products</Link>
          <span>/</span>
          <span className="text-text-primary">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-background-card border border-border">
              <motion.img
                key={selectedImage}
                src={product.images[selectedImage]}
                alt={`${product.name} - Image ${selectedImage + 1}`}
                className="w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background-secondary/80 backdrop-blur text-text-secondary hover:text-text-primary hover:bg-background-secondary transition-all"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background-secondary/80 backdrop-blur text-text-secondary hover:text-text-primary hover:bg-background-secondary transition-all"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
              {product.discountPercentage > 0 && (
                <span className="absolute top-4 left-4 badge badge-secondary backdrop-blur px-3 py-1">
                  <Tag className="w-3 h-3 mr-1" />
                  {product.discountPercentage}% OFF
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={classNames(
                    'w-20 h-20 rounded-xl overflow-hidden border-2 transition-all',
                    selectedImage === index
                      ? 'border-primary-500'
                      : 'border-transparent hover:border-border'
                  )}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-6">
              <span className="text-body-sm text-text-muted font-medium">{product.brand}</span>
              <h1 className="font-display text-display-lg font-bold text-text-primary mt-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 mt-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={classNames(
                        'w-5 h-5',
                        i < product.rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-border'
                      )}
                    />
                  ))}
                </div>
                <span className="text-body-sm text-text-secondary">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-display-md font-bold text-text-primary">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-heading-md text-text-muted line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="badge badge-success">
                    Save {product.discountPercentage}%
                  </span>
                </>
              )}
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-2">
                {product.inStock ? (
                  <>
                    <span className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-body text-green-400">In Stock</span>
                    <span className="text-body-sm text-text-muted">Ready to ship</span>
                  </>
                ) : (
                  <>
                    <span className="w-2 h-2 bg-red-500 rounded-full" />
                    <span className="text-body text-red-400">Out of Stock</span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5 text-text-muted" />
                <span className="text-body-sm text-text-secondary">
                  {product.inStock ? 'Ships within 2-3 business days' : 'Notify me when available'}
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 mb-8">
              <span className="text-body font-medium text-text-primary">Quantity:</span>
              <div className="flex items-center border border-border rounded-xl">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <span className="px-4 py-2 text-body font-medium text-text-primary">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
                  disabled={!product.inStock}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 btn btn-primary"
                disabled={!product.inStock}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </button>
              <button
                onClick={handleWishlistToggle}
                className="btn btn-outline"
                disabled={!product.inStock}
              >
                <Heart
                  className="w-5 h-5 mr-2"
                  fill={isInWishlist(product.id) ? 'currentColor' : 'none'}
                />
                {isInWishlist(product.id) ? 'Remove' : 'Add to Wishlist'}
              </button>
              <button className="btn btn-secondary">
                <Share className="w-5 h-5 mr-2" />
                Share
              </button>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-4 p-6 bg-background-card border border-border rounded-2xl">
              <div>
                <p className="text-body-sm text-text-muted mb-1">Processor</p>
                <p className="text-body font-medium text-text-primary">
                  {product.specs['Processor'] || 'Intel Core i9'}
                </p>
              </div>
              <div>
                <p className="text-body-sm text-text-muted mb-1">RAM</p>
                <p className="text-body font-medium text-text-primary">
                  {product.specs['RAM'] || '32GB DDR5'}
                </p>
              </div>
              <div>
                <p className="text-body-sm text-text-muted mb-1">Storage</p>
                <p className="text-body font-medium text-text-primary">
                  {product.specs['Storage'] || '2TB SSD'}
                </p>
              </div>
              <div>
                <p className="text-body-sm text-text-muted mb-1">Graphics</p>
                <p className="text-body font-medium text-text-primary">
                  {product.specs['Graphics'] || 'NVIDIA RTX 4080'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-border">
            <button
              onClick={() => setActiveTab('description')}
              className={classNames(
                'px-6 py-4 text-body font-medium border-b-2 transition-all',
                activeTab === 'description'
                  ? 'border-primary-500 text-primary-400'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              )}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={classNames(
                'px-6 py-4 text-body font-medium border-b-2 transition-all',
                activeTab === 'specs'
                  ? 'border-primary-500 text-primary-400'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              )}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={classNames(
                'px-6 py-4 text-body font-medium border-b-2 transition-all',
                activeTab === 'reviews'
                  ? 'border-primary-500 text-primary-400'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              )}
            >
              Reviews ({product.reviewCount})
            </button>
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="max-w-3xl">
                <h2 className="text-heading-lg font-bold text-text-primary mb-4">
                  Product Description
                </h2>
                <p className="text-body text-text-secondary leading-relaxed">
                  The ASUS ROG Strix G16 is built for victory with an Intel Core i9-14900HX processor and NVIDIA GeForce RTX 4080 Laptop GPU. Featuring a stunning 16" Nebula Display with QHD+ resolution and 240Hz refresh rate, this machine delivers esports-grade performance in a sleek, portable design. Advanced liquid metal cooling and a vapor chamber keep thermals in check during intense gaming sessions.
                </p>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="max-w-4xl">
                <h2 className="text-heading-lg font-bold text-text-primary mb-6">
                  Technical Specifications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex justify-between py-3 border-b border-border"
                    >
                      <span className="text-body text-text-secondary">{spec.label}</span>
                      <span className="text-body font-medium text-text-primary">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="max-w-4xl">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-heading-lg font-bold text-text-primary">
                    Customer Reviews
                  </h2>
                  <button className="btn btn-primary">
                    Write a Review
                  </button>
                </div>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="p-6 bg-background-card border border-border rounded-2xl">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400 font-medium">
                            {review.name.charAt(0)}
                          </span>
                          <div>
                            <p className="font-medium text-text-primary">{review.name}</p>
                            <div className="flex items-center gap-1">
                              <span className="text-body-sm text-yellow-400">
                                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                              </span>
                              {review.verified && (
                                <span className="badge badge-success text-caption">Verified Purchase</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <span className="text-body-sm text-text-muted">
                          {new Date(review.date).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="font-medium text-text-primary mb-2">{review.title}</h3>
                      <p className="text-body text-text-secondary">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}