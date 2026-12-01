import React, { useState, useCallback } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { classNames } from '@/utils/formatters';
import type { Testimonial } from '@/types/product';

interface CustomerReviewsProps {
  testimonials: Testimonial[];
}

export function CustomerReviews({ testimonials }: CustomerReviewsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  return (
    <div className="section-container py-14 lg:py-20 border-t border-white/[0.06]">
      <div className="text-center mb-12">
        <span className="font-telemetry-badge text-[10px] text-secondary uppercase tracking-widest">
          VERIFIED SHOWROOM LOGS
        </span>
        <h2 className="font-display text-headline-xl-mobile md:text-headline-xl font-bold mt-1 mb-3 text-primary">
          Enthusiast Telemetry Reports
        </h2>
        <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Feedback from creators, engineers, and esports competitors across India.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="w-full flex-shrink-0 px-2 sm:px-4">
                <div className="bg-surface-container-low/80 backdrop-blur-xl p-8 lg:p-10 rounded-xl border border-white/[0.08] text-center">
                  <Quote className="w-10 h-10 text-primary-container/25 mx-auto mb-5" />
                  <div className="flex justify-center gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={classNames(
                          'w-5 h-5',
                          i < testimonial.rating
                            ? 'fill-primary-container text-primary-container'
                            : 'text-outline-variant'
                        )}
                      />
                    ))}
                  </div>
                  <h3 className="font-headline-md text-headline-md font-bold mb-3 text-primary">
                    {testimonial.title}
                  </h3>
                  <p className="font-body-lg text-on-surface-variant mb-7 leading-relaxed max-w-2xl mx-auto">
                    &ldquo;{testimonial.comment}&rdquo;
                  </p>
                  <div className="flex items-center justify-center gap-3.5">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-11 h-11 rounded-full border border-primary-container/50 object-cover"
                    />
                    <div className="text-left">
                      <p className="font-headline-sm text-[14px] font-bold text-primary">
                        {testimonial.name}
                      </p>
                      <p className="font-telemetry-badge text-[10px] text-outline">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={prev}
            className="p-2.5 rounded-full bg-surface-container-low border border-white/[0.08] text-on-surface-variant hover:text-primary hover:border-primary-container/50 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={classNames(
                  'h-2 rounded-full transition-all',
                  i === currentIndex ? 'bg-primary-container w-6' : 'bg-surface-container-highest w-2'
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            className="p-2.5 rounded-full bg-surface-container-low border border-white/[0.08] text-on-surface-variant hover:text-primary hover:border-primary-container/50 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
