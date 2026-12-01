import React from 'react';
import { ArrowUpDown } from 'lucide-react';

const sortOptions = [
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popularity', label: 'Popularity' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'rating', label: 'Best Rated' },
] as const;

interface ProductSortProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProductSort({ value, onChange }: ProductSortProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5 text-on-surface-variant">
        <ArrowUpDown className="w-4 h-4 text-primary-container" />
        <span className="font-telemetry-badge text-[11px] uppercase tracking-wider">Sort:</span>
      </div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3.5 py-2 bg-surface-container-low border border-white/[0.08] rounded-lg font-telemetry-data text-[12px] text-on-surface cursor-pointer focus:outline-none focus:border-primary-container transition-all"
        aria-label="Sort laptops"
      >
        {sortOptions.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-surface-container-high">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
