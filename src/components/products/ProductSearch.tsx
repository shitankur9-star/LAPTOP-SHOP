import React from 'react';
import { Search, X } from 'lucide-react';
import { classNames } from '@/utils/formatters';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function ProductSearch({ value, onChange, placeholder = 'Search laptops...' }: ProductSearchProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative mb-4">
      <Search
        className={classNames(
          'absolute left-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none',
          reducedMotion ? 'w-5 h-5' : 'w-5 h-5'
        )}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-10 py-3 bg-background-tertiary border border-border rounded-xl text-text-primary placeholder-text-muted focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:bg-background-card"
        aria-label="Search laptops"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-text-muted hover:text-text-primary hover:bg-background-card transition-colors"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}