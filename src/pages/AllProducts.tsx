import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { ProductGrid } from '@/components/products/ProductGrid';
import { ProductFilters, defaultFilters, type Filters } from '@/components/products/ProductFilters';
import { ProductSearch } from '@/components/products/ProductSearch';
import { ProductSort } from '@/components/products/ProductSort';
import { SectionContainer } from '@/components/common/Layout';
import { products as allProducts } from '@/utils/productData';
import type { Product } from '@/types/product';

type SortOption = 'price-asc' | 'price-desc' | 'popularity' | 'newest' | 'rating';

export function AllProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<Filters>({
    ...defaultFilters,
    selectedCategories: searchParams.get('category') ? [searchParams.get('category')!] : [],
    searchQuery: searchParams.get('search') || '',
  });
  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.processor.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filters.selectedBrands.length > 0) {
      result = result.filter((p) => filters.selectedBrands.includes(p.brand));
    }

    if (filters.selectedCategories.length > 0) {
      result = result.filter((p) => filters.selectedCategories.includes(p.category));
    }

    if (filters.priceRange[0] > 0 || filters.priceRange[1] !== Infinity) {
      result = result.filter(
        (p) => p.discountedPrice >= filters.priceRange[0] && p.discountedPrice <= filters.priceRange[1]
      );
    }

    if (filters.selectedProcessors.length > 0) {
      result = result.filter((p) =>
        filters.selectedProcessors.some((pr) => p.processor.includes(pr.replace('Intel ', '').replace('AMD ', '')))
      );
    }

    if (filters.selectedRam.length > 0) {
      result = result.filter((p) => filters.selectedRam.some((r) => p.ram.includes(r)));
    }

    if (filters.selectedStorage.length > 0) {
      result = result.filter((p) => filters.selectedStorage.some((s) => p.storage.includes(s.split(' ')[0])));
    }

    if (filters.selectedGraphics.length > 0) {
      result = result.filter((p) =>
        filters.selectedGraphics.some((g) => p.graphics.includes(g.replace('NVIDIA ', '')))
      );
    }

    return result;
  }, [filters]);

  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.discountedPrice - b.discountedPrice);
      case 'price-desc':
        return sorted.sort((a, b) => b.discountedPrice - a.discountedPrice);
      case 'popularity':
        return sorted.sort((a, b) => b.reviewCount - a.reviewCount);
      case 'newest':
        return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted;
    }
  }, [filteredProducts, sortBy]);

  const handleClearFilters = () => {
    setFilters({ ...defaultFilters });
    setSearchParams({});
  };

  const activeFilterCount =
    filters.selectedBrands.length +
    filters.selectedCategories.length +
    filters.selectedProcessors.length +
    filters.selectedRam.length +
    filters.selectedStorage.length +
    filters.selectedGraphics.length +
    (filters.priceRange[0] > 0 ? 1 : 0);

  return (
    <SectionContainer>
      <div className="py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-display-lg font-bold mb-2 text-text-primary">
            All Laptops
          </h1>
          <p className="text-body text-text-secondary">
            {sortedProducts.length} products found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters (desktop) */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24">
              <ProductFilters filters={filters} onChange={setFilters} />
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <ProductSearch
                  value={filters.searchQuery}
                  onChange={(value) => setFilters({ ...filters, searchQuery: value })}
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="lg:hidden btn btn-secondary"
                  aria-label="Open filters"
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                </button>
                <div className="min-w-[200px]">
                  <ProductSort value={sortBy} onChange={(v) => setSortBy(v as SortOption)} />
                </div>
              </div>
            </div>

            {activeFilterCount > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                <button
                  onClick={handleClearFilters}
                  className="badge badge-primary gap-1"
                >
                  Clear all <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {sortedProducts.length === 0 ? (
              <div className="py-24 text-center">
                <p className="text-heading-md text-text-primary mb-2">No products found</p>
                <p className="text-body text-text-secondary mb-6">
                  Try adjusting your filters or search query
                </p>
                <button onClick={handleClearFilters} className="btn btn-primary">
                  Clear Filters
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {sortedProducts.map((product) => (
                  <ProductGridItem key={product.id} product={product} />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <motion.div
            className="absolute right-0 top-0 h-full w-full max-w-sm bg-background-card border-l border-border overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
          >
            <div className="sticky top-0 bg-background-card border-b border-border p-4 flex items-center justify-between z-10">
              <h2 className="text-heading-md font-bold text-text-primary">Filters</h2>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-background-tertiary"
                aria-label="Close filters"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4">
              <ProductFilters filters={filters} onChange={setFilters} />
            </div>
          </motion.div>
        </div>
      )}
    </SectionContainer>
  );
}

// Simple wrapper to avoid circular import
import { ProductCard } from '@/components/products/ProductCard';
function ProductGridItem({ product }: { product: Product }) {
  return <ProductCard product={product} size="md" showButtons={true} />;
}