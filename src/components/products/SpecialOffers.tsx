import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Tag, Clock } from 'lucide-react';
import type { PromotionalOffer } from '@/types/product';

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
  const countdown = useCountdown(offers[0]?.validUntil);

  if (!offers || offers.length === 0) return null;

  return (
    <div className="section-container py-14 lg:py-20 border-t border-white/[0.06]">
      <div className="text-center mb-10">
        <span className="font-telemetry-badge text-[10px] text-primary-container uppercase tracking-widest">
          PROMOTION ACTIVE • CODE ANKURPRO
        </span>
        <h2 className="font-display text-headline-xl-mobile md:text-headline-xl font-bold mt-1 mb-3 text-primary">
          Mega Tech Fest Offers
        </h2>
        <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Up to 35% OFF on RTX 40-Series rigs plus complimentary thermal compound tuning and extended warranty.
        </p>

        {offers[0]?.validUntil && (
          <div className="flex items-center justify-center gap-4 mt-6">
            <Clock className="w-4 h-4 text-primary-container" />
            <span className="font-telemetry-badge text-[11px] text-on-surface-variant uppercase">
              Window Closes In:
            </span>
            <div className="flex gap-2">
              {[
                { value: countdown.days, label: 'Days' },
                { value: countdown.hours, label: 'Hrs' },
                { value: countdown.minutes, label: 'Min' },
                { value: countdown.seconds, label: 'Sec' },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-lg bg-surface-container-low border border-white/[0.08] flex items-center justify-center countdown-digit text-[16px]">
                    {String(item.value).padStart(2, '0')}
                  </div>
                  <span className="font-telemetry-badge text-[9px] text-outline mt-1 uppercase">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {offers.map((offer, index) => (
          <motion.div
            key={offer.id}
            className="group relative overflow-hidden rounded-xl border border-white/[0.08] hover:border-primary-container/40 bg-surface-container-low/80 backdrop-blur-xl transition-all"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
          >
            <div className="grid md:grid-cols-2 relative">
              <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden bg-surface-container-lowest">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3">
                  <span className="telemetry-chip-cyan backdrop-blur inline-flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {offer.discount}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-center">
                <h3 className="font-headline-md text-headline-md font-bold text-primary mb-2">
                  {offer.title}
                </h3>
                <p className="font-body-md text-on-surface-variant mb-5">{offer.description}</p>
                <Link
                  to={offer.ctaLink}
                  className="inline-flex items-center gap-2 text-primary-container font-label-action text-[13px] font-bold hover:gap-3 transition-all w-fit"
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
