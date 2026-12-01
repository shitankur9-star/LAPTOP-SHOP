import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CategoryInfo } from '@/types/product';

interface CategoryCardsProps {
  items: CategoryInfo[];
}

export function CategoryCards({ items }: CategoryCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          className="group relative overflow-hidden rounded-xl border border-white/[0.08] hover:border-primary-container/40 bg-surface-container-low/80 backdrop-blur-xl transition-all"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.08 }}
          whileHover={{ y: -6 }}
        >
          <Link to={`/products?category=${item.id}`} className="block">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 opacity-75 group-hover:opacity-95"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/75 to-transparent" />
            <div className="absolute top-3 left-3">
              <span className="telemetry-chip-cyan">
                {item.productCount} {item.productCount === 1 ? 'RIG' : 'RIGS'}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="font-headline-sm text-headline-sm font-bold text-primary mb-1">
                {item.title}
              </h3>
              <p className="font-body-sm text-on-surface-variant mb-3 line-clamp-2">
                {item.description}
              </p>
              <div className="flex items-center gap-2 text-primary-container font-telemetry-data text-[12px] font-semibold group-hover:gap-3 transition-all">
                <span>EXPLORE CLASS</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
