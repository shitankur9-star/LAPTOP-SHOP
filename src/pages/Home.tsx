import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Headphones } from 'lucide-react';
import { SectionContainer } from '@/components/common/Layout';
import { SectionTitle } from '@/components/common/Layout';
import { SectionSubtitle } from '@/components/common/Layout';
import { Button } from '@/components/common/Button';
import { ProductGrid } from '@/components/products/ProductGrid';
import { CategoryCards } from '@/components/products/CategoryCards';
import { SpecialOffers } from '@/components/products/SpecialOffers';
import { WhyChooseUs } from '@/components/products/WhyChooseUs';
import { CustomerReviews } from '@/components/products/CustomerReviews';
import { categories, getFeaturedProducts, promotionalOffers, testimonials } from '@/utils/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Home() {
  const reducedMotion = useReducedMotion();
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden min-h-[calc(100vh-5rem)] flex items-center">
        {/* Glowing gradient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-500/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary-500/20 rounded-full blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.08),transparent_60%)]" />
        </div>

        {/* Floating particles */}
        {!reducedMotion && (
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-primary-400/60"
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 53) % 100}%`,
                }}
                animate={{
                  y: [0, -40, 0],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: 4 + (i % 5),
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>
        )}

        <SectionContainer>
          <div className="grid lg:grid-cols-2 gap-12 items-center py-16">
            {/* Left: text */}
            <div>
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-body-sm mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Sparkles className="w-4 h-4" />
                Premium Laptop Showroom
              </motion.div>

              <motion.h1
                className="font-display text-display-xl font-bold mb-6 text-balance leading-[1.05]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                FIND YOUR{' '}
                <span className="gradient-text">PERFECT LAPTOP</span>
              </motion.h1>

              <motion.p
                className="text-body-lg text-text-secondary mb-8 max-w-lg"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                Explore powerful laptops designed for gaming, creativity, productivity, and everyday
                performance.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <Link to="/products">
                  <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                    Explore Collection
                  </Button>
                </Link>
                <Link to="/products">
                  <Button variant="secondary" size="lg">
                    Shop Now
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                className="flex flex-wrap gap-8 mt-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              >
                {[
                  { value: '500+', label: 'Products' },
                  { value: '50K+', label: 'Happy Customers' },
                  { value: '10+', label: 'Top Brands' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-heading-lg font-bold gradient-text">{stat.value}</p>
                    <p className="text-body-sm text-text-muted">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: laptop render */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
            >
              <div className={`relative ${reducedMotion ? '' : 'laptop-float'}`}>
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/30 to-secondary-500/30 blur-3xl rounded-full scale-90" />
                <img
                  src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=900&h=700&fit=crop"
                  alt="Premium gaming laptop"
                  className="relative rounded-3xl w-full shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] border border-border/50"
                />
              </div>
            </motion.div>
          </div>
        </SectionContainer>
      </section>

      {/* ===== CATEGORIES ===== */}
      <SectionContainer>
        <div className="py-16 lg:py-24">
          <div className="text-center mb-12">
            <SectionTitle>BROWSE BY CATEGORY</SectionTitle>
            <SectionSubtitle className="mx-auto">
              Explore our premium selection of laptops across different categories
            </SectionSubtitle>
          </div>
          <CategoryCards items={categories} />
        </div>
      </SectionContainer>

      {/* ===== FEATURED PRODUCTS ===== */}
      <SectionContainer>
        <div className="py-16 lg:py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <SectionTitle>FEATURED LAPTOPS</SectionTitle>
              <SectionSubtitle>Handpicked top-rated laptops and latest arrivals</SectionSubtitle>
            </div>
            <Link
              to="/products"
              className="hidden sm:inline-flex items-center gap-2 text-primary-400 font-medium hover:gap-3 transition-all"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </SectionContainer>

      {/* ===== SPECIAL OFFERS ===== */}
      <SpecialOffers offers={promotionalOffers} />

      {/* ===== WHY CHOOSE US ===== */}
      <WhyChooseUs />

      {/* ===== CUSTOMER REVIEWS ===== */}
      <CustomerReviews testimonials={testimonials} />

      {/* ===== CTA BANNER ===== */}
      <SectionContainer>
        <div className="py-16">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary-600 to-secondary-600 p-12 lg:p-16 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent_70%)]" />
            <div className="relative">
              <h2 className="font-display text-display-md font-bold text-white mb-4">
                Ready to Upgrade?
              </h2>
              <p className="text-body-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Visit our showroom or browse online to discover the perfect laptop for your needs.
              </p>
              <Link to="/products">
                <Button
                  variant="secondary"
                  size="lg"
                  className="bg-white text-primary-700 hover:bg-white/90 border-0"
                >
                  Shop All Laptops
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}