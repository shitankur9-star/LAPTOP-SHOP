import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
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
    <div className="section-container py-16 lg:py-24">
      <div className="text-center mb-16">
        <motion.h2
          className="font-display text-display-lg font-bold mb-4 text-text-primary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          CUSTOMER STORIES
        </motion.h2>
        <motion.p
          className="text-body-lg text-text-secondary max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Hear from our satisfied customers who trusted us with their technology needs.
        </motion.p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                <motion.div
                  className="glass p-8 lg:p-12 rounded-3xl border border-border text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Quote className="w-12 h-12 text-primary-500/20 mx-auto mb-6" />
                  <div className="flex justify-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={classNames(
                          'w-6 h-6',
                          i < testimonial.rating
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-border'
                        )}
                      />
                    ))}
                  </div>
                  <h3 className="font-display text-heading-lg font-bold mb-3 text-text-primary">
                    {testimonial.title}
                  </h3>
                  <p className="text-body-lg text-text-secondary mb-8 leading-relaxed max-w-2xl mx-auto">
                    "{testimonial.comment}"
                  </p>
                  <div className="flex items-center justify-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full border-2 border-primary-500/50"
                    />
                    <div className="text-left">
                      <p className="font-medium text-text-primary">{testimonial.name}</p>
                      <p className="text-body-sm text-text-muted">{testimonial.location}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          <button
            onClick={prev}
            className="p-3 rounded-full bg-background-tertiary border border-border text-text-secondary hover:text-text-primary hover:border-primary-500 hover:bg-primary-500/10 transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={classNames(
                  'w-2 h-2 rounded-full transition-all',
                  i === currentIndex
                    ? 'bg-primary-500 w-6'
                    : 'bg-border hover:bg-text-muted'
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="p-3 rounded-full bg-background-tertiary border border-border text-text-secondary hover:text-text-primary hover:border-primary-500 hover:bg-primary-500/10 transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}