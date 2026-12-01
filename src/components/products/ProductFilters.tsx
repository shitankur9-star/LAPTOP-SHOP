import React from 'react';
import { Filter, X } from 'lucide-react';
import { classNames } from '@/utils/formatters';
import { BRANDS, PROCESSORS, RAM_OPTIONS, STORAGE_OPTIONS, GRAPHICS_OPTIONS } from '@/utils/constants';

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

export function ProductFilters({ filters, onChange }: ProductFiltersProps) {
  const toggleArrayItem = (array: string[], value: string) =>
    array.includes(value) ? array.filter((v) => v !== value) : [...array, value];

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
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] !== Infinity;

  const renderCheckboxGroup = (
    title: string,
    options: readonly string[],
    selected: string[],
    onToggle: (val: string) => void
  ) => (
    <div>
      <h4 className="font-telemetry-badge text-[10px] uppercase tracking-wider text-outline mb-2.5">
        {title}
      </h4>
      <div className="space-y-1.5">
        {options.map((opt) => {
          const checked = selected.includes(opt);
          return (
            <label
              key={opt}
              className="flex items-center gap-2.5 text-[13px] text-on-surface-variant hover:text-primary transition-colors cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(opt)}
                className="sr-only"
              />
              <span
                className={classNames(
                  'w-4 h-4 rounded-sm border flex items-center justify-center transition-all shrink-0',
                  checked
                    ? 'bg-primary-container/20 border-primary-container shadow-[0_0_10px_rgba(0,242,254,0.3)]'
                    : 'border-outline-variant bg-surface-container-lowest'
                )}
              >
                {checked && <span className="w-2 h-2 bg-primary-container rotate-45" />}
              </span>
              <span className="truncate capitalize">{opt}</span>
            </label>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="bg-surface-container-low/80 backdrop-blur-xl rounded-xl border border-white/[0.08] p-5 space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
        <h3 className="font-headline-sm text-[15px] font-bold text-primary flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary-container" />
          Telemetry Filters
        </h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClearFilters}
            className="font-telemetry-badge text-[10px] text-primary-container hover:underline uppercase"
          >
            Reset
          </button>
        )}
      </div>

      {renderCheckboxGroup('Brand', BRANDS, filters.selectedBrands, (brand) =>
        onChange({ ...filters, selectedBrands: toggleArrayItem(filters.selectedBrands, brand) })
      )}

      {renderCheckboxGroup(
        'Chassis Class',
        ['gaming', 'business', 'student', 'creator', 'ultrabook', 'macbook'],
        filters.selectedCategories,
        (cat) =>
          onChange({
            ...filters,
            selectedCategories: toggleArrayItem(filters.selectedCategories, cat),
          })
      )}

      <div>
        <h4 className="font-telemetry-badge text-[10px] uppercase tracking-wider text-outline mb-2.5">
          Max Budget (₹)
        </h4>
        <div className="space-y-2">
          <div className="flex justify-between font-telemetry-data text-[12px] text-primary-container">
            <span>₹0</span>
            <span>
              {filters.priceRange[1] === Infinity
                ? '₹4,00,000+'
                : `₹${filters.priceRange[1].toLocaleString('en-IN')}`}
            </span>
          </div>
          <input
            type="range"
            min="50000"
            max="400000"
            step="10000"
            value={filters.priceRange[1] === Infinity ? 400000 : filters.priceRange[1]}
            onChange={(e) => {
              const val = Number(e.target.value);
              onChange({
                ...filters,
                priceRange: [0, val >= 400000 ? Infinity : val],
              });
            }}
            className="w-full accent-primary-container cursor-pointer"
            aria-label="Maximum price range slider"
          />
        </div>
      </div>

      {renderCheckboxGroup(
        'Processor',
        PROCESSORS.slice(0, 8),
        filters.selectedProcessors,
        (proc) =>
          onChange({
            ...filters,
            selectedProcessors: toggleArrayItem(filters.selectedProcessors, proc),
          })
      )}

      {renderCheckboxGroup('Memory', RAM_OPTIONS.slice(0, 6), filters.selectedRam, (ram) =>
        onChange({ ...filters, selectedRam: toggleArrayItem(filters.selectedRam, ram) })
      )}

      {renderCheckboxGroup(
        'Storage',
        STORAGE_OPTIONS.slice(0, 4),
        filters.selectedStorage,
        (storage) =>
          onChange({
            ...filters,
            selectedStorage: toggleArrayItem(filters.selectedStorage, storage),
          })
      )}

      {renderCheckboxGroup(
        'Graphics',
        GRAPHICS_OPTIONS.slice(3, 10),
        filters.selectedGraphics,
        (gpu) =>
          onChange({
            ...filters,
            selectedGraphics: toggleArrayItem(filters.selectedGraphics, gpu),
          })
      )}

      {hasActiveFilters && (
        <div className="pt-3 border-t border-white/[0.06]">
          <button
            type="button"
            onClick={handleClearFilters}
            className="w-full btn-secondary btn-sm"
          >
            <X className="w-3.5 h-3.5" />
            Clear Active Filters
          </button>
        </div>
      )}
    </div>
  );
}
