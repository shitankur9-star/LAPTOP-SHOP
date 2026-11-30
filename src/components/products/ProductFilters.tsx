import React from 'react';
import { Filter, X } from 'lucide-react';
import { classNames } from '@/utils/formatters';
import { BRANDS, PROCESSORS, RAM_OPTIONS, STORAGE_OPTIONS, GRAPHICS_OPTIONS } from '@/utils/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface Filters {
  searchQuery: string;
  selectedBrands: string[];
  priceRange: [number, number];
  selectedProcessors: string[];
  selectedRam: string[];
  selectedStorage: string[];
  selectedGraphics: string[];
  selectedCategories: string[];
}

export const defaultFilters: Filters = {
  searchQuery: '',
  selectedBrands: [],
  priceRange: [0, Infinity],
  selectedProcessors: [],
  selectedRam: [],
  selectedStorage: [],
  selectedGraphics: [],
  selectedCategories: [],
};

interface ProductFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  resultCount?: number;
}

export function ProductFilters({ filters, onChange, resultCount = 0 }: ProductFiltersProps) {
  const reducedMotion = useReducedMotion();

  const toggleArrayItem = (array: string[], value: string) =>
    array.includes(value) ? array.filter((v) => v !== value) : [...array, value];

  const handleBrandChange = (brand: string) => {
    onChange({
      ...filters,
      selectedBrands: toggleArrayItem(filters.selectedBrands, brand),
    });
  };

  const handleCategoryChange = (category: string) => {
    onChange({
      ...filters,
      selectedCategories: toggleArrayItem(filters.selectedCategories, category),
    });
  };

  const handleProcessorChange = (processor: string) => {
    onChange({
      ...filters,
      selectedProcessors: toggleArrayItem(filters.selectedProcessors, processor),
    });
  };

  const handleRamChange = (ram: string) => {
    onChange({
      ...filters,
      selectedRam: toggleArrayItem(filters.selectedRam, ram),
    });
  };

  const handleStorageChange = (storage: string) => {
    onChange({
      ...filters,
      selectedStorage: toggleArrayItem(filters.selectedStorage, storage),
    });
  };

  const handleGraphicsChange = (graphics: string) => {
    onChange({
      ...filters,
      selectedGraphics: toggleArrayItem(filters.selectedGraphics, graphics),
    });
  };

  const handlePriceChange = (value: number) => {
    onChange({
      ...filters,
      priceRange: [Math.min(value, filters.priceRange[1]), filters.priceRange[1]],
    });
  };

  const handleClearFilters = () => {
    onChange({ ...defaultFilters, searchQuery: filters.searchQuery });
  };

  const hasActiveFilters =
    filters.selectedBrands.length > 0 ||
    filters.selectedCategories.length > 0 ||
    filters.selectedProcessors.length > 0 ||
    filters.selectedRam.length > 0 ||
    filters.selectedStorage.length > 0 ||
    filters.selectedGraphics.length > 0 ||
    filters.priceRange[0] > 0;

  return (
    <div className="glass rounded-2xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-heading-sm font-semibold text-text-primary flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary-400" />
          Filters
        </h3>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="text-body-sm text-primary-400 hover:text-primary-300 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <div>
        <h4 className="text-body-sm font-medium text-text-secondary mb-3">Brand</h4>
        <div className="space-y-2">
          {BRANDS.map((brand) => (
            <label
              key={brand}
              className="flex items-center justify-between text-body-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.selectedBrands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                className="sr-only"
              />
              <span
                className={classNames(
                  'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                  filters.selectedBrands.includes(brand)
                    ? 'bg-primary-500 border-primary-500'
                    : 'border-border-light'
                )}
              >
                {filters.selectedBrands.includes(brand) && (
                  <span className="w-2 h-2 bg-white rounded-full" />
                )}
              </span>
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-body-sm font-medium text-text-secondary mb-3">Category</h4>
        <div className="space-y-2">
          {['gaming', 'business', 'student', 'creator', 'ultrabook', 'macbook', 'accessories', 'refurbished'].map((category) => (
            <label
              key={category}
              className="flex items-center justify-between text-body-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer capitalize"
            >
              <input
                type="checkbox"
                checked={filters.selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
                className="sr-only"
              />
              <span
                className={classNames(
                  'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                  filters.selectedCategories.includes(category)
                    ? 'bg-primary-500 border-primary-500'
                    : 'border-border-light'
                )}
              >
                {filters.selectedCategories.includes(category) && (
                  <span className="w-2 h-2 bg-white rounded-full" />
                )}
              </span>
              <span className="capitalize">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-body-sm font-medium text-text-secondary mb-3">Price Range (₹)</h4>
        <div className="space-y-2">
          <div className="flex gap-2">
            <input
              type="number"
              value={filters.priceRange[0]}
              onChange={(e) => handlePriceChange(Number(e.target.value))}
              className="w-full px-3 py-2 bg-background-tertiary border border-border rounded-lg text-text-primary text-body-sm focus:outline-none focus:border-primary-500"
              placeholder="Min"
              aria-label="Minimum price"
            />
            <span className="text-text-muted mt-3">-</span>
            <input
              type="number"
              value={filters.priceRange[1] === Infinity ? '' : filters.priceRange[1]}
              onChange={(e) => handlePriceChange(Number(e.target.value))}
              className="w-full px-3 py-2 bg-background-tertiary border border-border rounded-lg text-text-primary text-body-sm focus:outline-none focus:border-primary-500"
              placeholder="Max"
              aria-label="Maximum price"
            />
          </div>
          <input
            type="range"
            min="0"
            max="300000"
            step="10000"
            value={Math.min(filters.priceRange[1], 300000)}
            onChange={(e) => handlePriceChange(Number(e.target.value))}
            className="w-full accent-primary-500"
            aria-label="Price range slider"
          />
        </div>
      </div>

      <div>
        <h4 className="text-body-sm font-medium text-text-secondary mb-3">Processor</h4>
        <div className="space-y-2">
          {PROCESSORS.slice(0, 8).map((processor) => (
            <label
              key={processor}
              className="flex items-center justify-between text-body-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.selectedProcessors.includes(processor)}
                onChange={() => handleProcessorChange(processor)}
                className="sr-only"
              />
              <span
                className={classNames(
                  'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                  filters.selectedProcessors.includes(processor)
                    ? 'bg-primary-500 border-primary-500'
                    : 'border-border-light'
                )}
              >
                {filters.selectedProcessors.includes(processor) && (
                  <span className="w-2 h-2 bg-white rounded-full" />
                )}
              </span>
              <span>{processor}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-body-sm font-medium text-text-secondary mb-3">RAM</h4>
        <div className="space-y-2">
          {RAM_OPTIONS.map((ram) => (
            <label
              key={ram}
              className="flex items-center justify-between text-body-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.selectedRam.includes(ram)}
                onChange={() => handleRamChange(ram)}
                className="sr-only"
              />
              <span
                className={classNames(
                  'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                  filters.selectedRam.includes(ram)
                    ? 'bg-primary-500 border-primary-500'
                    : 'border-border-light'
                )}
              >
                {filters.selectedRam.includes(ram) && (
                  <span className="w-2 h-2 bg-white rounded-full" />
                )}
              </span>
              <span>{ram}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-body-sm font-medium text-text-secondary mb-3">Storage</h4>
        <div className="space-y-2">
          {STORAGE_OPTIONS.map((storage) => (
            <label
              key={storage}
              className="flex items-center justify-between text-body-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.selectedStorage.includes(storage)}
                onChange={() => handleStorageChange(storage)}
                className="sr-only"
              />
              <span
                className={classNames(
                  'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                  filters.selectedStorage.includes(storage)
                    ? 'bg-primary-500 border-primary-500'
                    : 'border-border-light'
                )}
              >
                {filters.selectedStorage.includes(storage) && (
                  <span className="w-2 h-2 bg-white rounded-full" />
                )}
              </span>
              <span>{storage}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-body-sm font-medium text-text-secondary mb-3">Graphics</h4>
        <div className="space-y-2">
          {GRAPHICS_OPTIONS.slice(0, 8).map((graphics) => (
            <label
              key={graphics}
              className="flex items-center justify-between text-body-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.selectedGraphics.includes(graphics)}
                onChange={() => handleGraphicsChange(graphics)}
                className="sr-only"
              />
              <span
                className={classNames(
                  'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
                  filters.selectedGraphics.includes(graphics)
                    ? 'bg-primary-500 border-primary-500'
                    : 'border-border-light'
                )}
              >
                {filters.selectedGraphics.includes(graphics) && (
                  <span className="w-2 h-2 bg-white rounded-full" />
                )}
              </span>
              <span>{graphics}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-border">
        <button
          onClick={handleClearFilters}
          className="w-full btn btn-secondary"
          aria-label="Clear all filters"
        >
          <X className="w-4 h-4 mr-2" />
          Clear Filters
        </button>
      </div>
    </div>
  );
}