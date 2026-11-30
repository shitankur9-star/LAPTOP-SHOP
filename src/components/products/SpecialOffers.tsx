import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag, Clock } from 'lucide-react';
import type { PromotionalOffer } from '@/types/product';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SpecialOffersProps {
  offers: PromotionalOffer[];
}

function useCountdown(targetDate?: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!targetDate) return;

    const update = () => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const diff = Math.max(0, target - now);

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}

export function SpecialOffers({ offers }: SpecialOffersProps) {
  const reducedMotion = useReducedMotion();
  const countdown = useCountdown(offers[0]?.validUntil);

  if (!offers || offers.length === 0) return null;

  return (
    <div className="section-container py-16 lg:py-24">
      <div className="text-center mb-12">
        <motion.h2
          className="font-display text-display-lg font-bold mb-4 text-text-primary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          UNBEATABLE DEALS. UNLIMITED PERFORMANCE.
        </motion.h2>
        <motion.p
          className="text-body-lg text-text-secondary max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Limited-time offers on premium gaming laptops, student discounts, and exclusive bundles.
        </motion.p>

        {/* Countdown Timer */}
        {offers[0]?.validUntil && (
          <motion.div
            className="flex items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Clock className="w-5 h-5 text-primary-400" />
            <span className="text-body-sm text-text-secondary">Ends in:</span>
            <div className="flex gap-2">
              {[
                { value: countdown.days, label: 'Days' },
                { value: countdown.hours, label: 'Hrs' },
                { value: countdown.minutes, label: 'Min' },
                { value: countdown.seconds, label: 'Sec' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-background-tertiary border border-border flex items-center justify-center countdown-digit text-body-lg">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <span className="text-caption text-text-muted mt-1">{item.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {offers.map((offer, index) => (
          <motion.div
            key={offer.id}
            className="group relative overflow-hidden rounded-3xl border border-border"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={reducedMotion ? {} : { scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-background-card" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-secondary-500/10" />

            <div className="grid md:grid-cols-2 relative">
              <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="badge badge-primary backdrop-blur px-3 py-1 inline-flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {offer.discount}
                  </span>
                </div>
              </div>

              <div className="p-6 md:p-8 flex flex-col justify-center">
                <h3 className="font-display text-heading-lg font-bold text-text-primary mb-3">
                  {offer.title}
                </h3>
                <p className="text-body text-text-secondary mb-6">{offer.description}</p>
                <Link
                  to={offer.ctaLink}
                  className="inline-flex items-center gap-2 text-primary-400 font-medium hover:gap-3 transition-all w-fit"
                >
                  {offer.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}