import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, GitCompareArrows } from 'lucide-react';
import { SectionContainer, SectionTitle, SectionSubtitle } from '@/components/common/Layout';
import { ProductGrid } from '@/components/products/ProductGrid';
import { CategoryCards } from '@/components/products/CategoryCards';
import { SpecialOffers } from '@/components/products/SpecialOffers';
import { WhyChooseUs } from '@/components/products/WhyChooseUs';
import { CustomerReviews } from '@/components/products/CustomerReviews';
import {
  categories,
  getFeaturedProducts,
  promotionalOffers,
  testimonials,
  getProductById,
  getProductTelemetry,
  FALLBACK_LAPTOP_IMAGE,
} from '@/utils/productData';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useToast } from '@/contexts/ToastContext';

export function Home() {
  const reducedMotion = useReducedMotion();
  const { showToast } = useToast();
  const featuredProducts = getFeaturedProducts().slice(0, 6);

  const arenaContenders = [
    getProductById('hp-victus-16-r1000'),
    getProductById('asus-rog-zephyrus-g16'),
    getProductById('lenovo-legion-pro-7i-gen9'),
  ].filter(Boolean);

  return (
    <div className="bg-background">
      {/* ===== OBSIDIAN CYBER-LUXE HERO ===== */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-12 left-1/4 w-[480px] h-[480px] bg-primary-container/10 rounded-full blur-[130px]" />
          <div className="absolute bottom-0 right-1/5 w-[460px] h-[460px] bg-secondary-container/15 rounded-full blur-[130px]" />
        </div>

        <SectionContainer>
          <div className="grid lg:grid-cols-12 gap-10 items-center py-14 lg:py-20">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <motion.div
                className="inline-flex items-center gap-2 px-3 py-1 rounded bg-surface-container-low border border-primary-container/30 text-primary-container font-telemetry-badge text-[10px] uppercase tracking-widest mb-5"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse" />
                SHOWROOM VAULT • LIVE BENCHMARKS 2025
              </motion.div>

              <motion.h1
                className="font-display text-display-hero-mobile md:text-display-hero font-bold text-primary tracking-tight mb-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
              >
                Precision Silicon. <span className="gradient-text">Zero Compromises.</span>
              </motion.h1>

              <motion.p
                className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14 }}
              >
                Bespoke gaming workstations, pantone-validated OLED creator rigs, and aerospace-grade
                portables. Every machine is chamber-benchmarked, thermal-repasted, and delivered
                100% bloatware-free.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Link to="/compare" className="btn-primary px-6 py-3">
                  <GitCompareArrows className="w-4 h-4" />
                  Enter Silicon Comparison Arena
                </Link>
                <Link to="/products" className="btn-outline px-6 py-3">
                  Explore Full Fleet
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>

              {/* Telemetry Stats Strip */}
              <div className="grid grid-cols-3 gap-4 mt-10 pt-6 border-t border-white/[0.08]">
                {[
                  { value: '24°C', label: 'CHAMBER AMBIENT' },
                  { value: '175W', label: 'PEAK GPU TGP' },
                  { value: '4°C–7°C', label: 'REPASTE DROP' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-headline-md font-bold text-primary-container">
                      {stat.value}
                    </p>
                    <p className="font-telemetry-badge text-[10px] text-outline tracking-wider">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Featured Live Telemetry Showcase Card */}
            <motion.div
              className="lg:col-span-6"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div
                className={`bg-surface-container-low/90 backdrop-blur-xl rounded-xl border border-white/[0.1] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.7)] relative overflow-hidden ${
                  reducedMotion ? '' : 'laptop-float'
                }`}
              >
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary-container/15 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex flex-col">
                    <span className="font-telemetry-badge text-[10px] text-surface-tint uppercase tracking-widest">
                      CHASSIS MATRIX v4.2
                    </span>
                    <h2 className="font-headline-sm text-primary font-bold">
                      3-Way Showroom Arena Preview
                    </h2>
                  </div>
                  <Link to="/compare" className="telemetry-chip-cyan hover:bg-primary-container/25">
                    LIVE ARENA →
                  </Link>
                </div>

                <div className="space-y-3">
                  {arenaContenders.map((item, idx) => {
                    if (!item) return null;
                    const tel = getProductTelemetry(item);
                    const pct = Math.round((tel.cinebenchR23 / 32800) * 100);
                    return (
                      <Link
                        key={item.id}
                        to={`/compare`}
                        className="flex items-center gap-3 p-3 rounded-lg bg-surface-container-lowest/80 border border-white/[0.06] hover:border-primary-container/40 transition-all group"
                      >
                        <img
                          src={item.images[0] || FALLBACK_LAPTOP_IMAGE}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_LAPTOP_IMAGE;
                          }}
                          className="w-16 h-12 object-contain rounded bg-surface-container p-1 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-headline-sm text-[14px] text-primary font-bold truncate group-hover:text-primary-container transition-colors">
                              {item.name}
                            </span>
                            <span className="font-telemetry-data text-[12px] text-primary-container font-bold shrink-0">
                              ₹{item.discountedPrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-[11px] font-telemetry-data text-on-surface-variant mt-0.5">
                            <span className="truncate">{tel.shortSpecs}</span>
                            <span className="text-secondary shrink-0 ml-2">
                              {tel.cinebenchR23.toLocaleString('en-IN')} pts
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden mt-1.5">
                            <div
                              className={`h-full rounded-full ${
                                idx === 1
                                  ? 'bg-gradient-to-r from-secondary-fixed-dim to-secondary'
                                  : 'bg-gradient-to-r from-primary-container to-surface-tint'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="font-telemetry-badge text-[10px] text-outline">
                    LAB ACCURACY ±1.2% • X-RITE VERIFIED
                  </span>
                  <Link
                    to="/compare"
                    className="font-label-action text-[12px] text-primary-container hover:underline font-bold"
                  >
                    Open Full Spec Matrix →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </SectionContainer>
      </section>

      {/* ===== CATEGORIES ===== */}
      <SectionContainer>
        <div className="py-14 lg:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-telemetry-badge text-[10px] text-surface-tint uppercase tracking-widest">
                HARDWARE MATRIX
              </span>
              <SectionTitle>Browse by Chassis Class</SectionTitle>
              <SectionSubtitle className="mb-0">
                Select a specialized performance tier calibrated for your workload.
              </SectionSubtitle>
            </div>
            <Link to="/products" className="btn-outline btn-sm w-fit">
              View All Classes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <CategoryCards items={categories} />
        </div>
      </SectionContainer>

      {/* ===== FEATURED RIGS ===== */}
      <SectionContainer>
        <div className="py-14 lg:py-20 border-t border-white/[0.06]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="font-telemetry-badge text-[10px] text-secondary uppercase tracking-widest">
                CHAMBER TESTED FLEET
              </span>
              <SectionTitle>Featured Showroom Rigs</SectionTitle>
              <SectionSubtitle className="mb-0">
                Compare telemetry directly or reserve with zero-bloatware pre-delivery tuning.
              </SectionSubtitle>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/compare" className="btn-secondary btn-sm">
                <GitCompareArrows className="w-4 h-4 text-primary-container" />
                Compare Matrix
              </Link>
              <Link to="/products" className="btn-primary btn-sm">
                All Laptops
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </SectionContainer>

      {/* ===== SPECIAL OFFERS ===== */}
      <SpecialOffers offers={promotionalOffers} />

      {/* ===== VIP INCLUSIONS / WHY CHOOSE US ===== */}
      <WhyChooseUs />

      {/* ===== CUSTOMER REVIEWS ===== */}
      <CustomerReviews testimonials={testimonials} />

      {/* ===== BOTTOM SHOWROOM HOTLINE BANNER ===== */}
      <section className="w-full bg-surface-container-high/40 border-t border-outline-variant/20 px-4 sm:px-6 lg:px-margin py-space-xl">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-space-lg">
          <div className="flex items-center gap-space-md">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-container via-surface-tint to-secondary-container p-[1px] shrink-0">
              <div className="w-full h-full bg-surface-container-lowest rounded-2xl flex items-center justify-center">
                <span className="material-symbols-outlined text-primary-container text-[28px]">
                  hardware
                </span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-headline-sm text-headline-sm text-primary font-bold">
                  Still Undecided on Thermals or TGP Wattage?
                </span>
                <span className="px-2 py-0.5 rounded bg-primary-container/20 text-primary-container font-telemetry-badge text-[10px]">
                  FREE APPOINTMENT
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                Book a complimentary 30-minute stress-testing session at our Bengaluru Tech Boulevard
                Showroom. Experience live FLIR thermal imaging, Cinebench runs, and sound meter tests
                with Ankur himself.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-space-sm shrink-0">
            <a
              className="flex items-center gap-2 bg-surface-container-low hover:bg-surface-container px-space-md py-2.5 rounded-full text-on-surface font-label-action text-label-action transition-all border border-white/[0.08]"
              href="tel:+919845078210"
            >
              <span className="material-symbols-outlined text-surface-tint text-[18px]">
                phone_in_talk
              </span>
              <span>+91 98450 78210</span>
            </a>
            <button
              type="button"
              onClick={() =>
                showToast(
                  'Concierge Booking Initiated',
                  'Showroom benchmark bay reserved. Expect confirmation WhatsApp within 10 mins.'
                )
              }
              className="bg-gradient-to-r from-primary-container via-surface-tint to-secondary text-on-primary-fixed font-label-action text-label-action px-space-lg py-2.5 rounded-full font-bold hover:shadow-[0_0_30px_rgba(0,242,254,0.4)] transition-all"
            >
              Schedule Hands-On Bench Test
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
