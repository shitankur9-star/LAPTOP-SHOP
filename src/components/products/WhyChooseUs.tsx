import React from 'react';
import { motion } from 'framer-motion';
import {
  Shield,
  Trophy,
  Target,
  Headphones,
  Truck,
  RefreshCw,
} from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: '100% Genuine Products',
    description: 'All laptops come with original manufacturer warranty and certification.',
    gradient: 'from-primary-500 to-primary-600',
  },
  {
    icon: Trophy,
    title: 'Official Warranty',
    description: 'Manufacturer warranty on all products with extended warranty options available.',
    gradient: 'from-secondary-500 to-secondary-600',
  },
  {
    icon: Target,
    title: 'Best Competitive Prices',
    description: 'Price match guarantee ensuring you get the best deal on every purchase.',
    gradient: 'from-green-500 to-green-600',
  },
  {
    icon: Headphones,
    title: 'Expert Technical Support',
    description: '24/7 technical assistance from certified technicians for all your needs.',
    gradient: 'from-blue-500 to-blue-600',
  },
];

export function WhyChooseUs() {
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
          WHY CHOOSE US
        </motion.h2>
        <motion.p
          className="text-body-lg text-text-secondary max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Experience premium quality, expert guidance, and unmatched service at ANKUR'S LAPTOP SHOWROOM.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            className="glass p-8 rounded-2xl border border-border hover:border-primary-500/30 transition-all duration-500"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-lg">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br ${feature.gradient}`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
            </div>
            <h3 className="font-display text-heading-md font-bold mb-3 text-text-primary">
              {feature.title}
            </h3>
            <p className="text-body text-text-secondary leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}