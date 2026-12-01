import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X, GitCompareArrows } from 'lucide-react';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters, defaultFilters, type Filters } from '@/components/products/ProductFilters';
import { ProductSearch } from '@/components/products/ProductSearch';
import { ProductSort } from '@/components/products/ProductSort';
import { SectionContainer } from '@/components/common/Layout';
import { products as allProducts } from '@/utils/productData';
import type { SortOption } from '@/types/product';

export function AllProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<Filters>({
    ...defaultFilters,
    selectedCategories: searchParams.get('category') ? [searchParams.get('category')!] : [],
    searchQuery: searchParams.get('search') || '',
  });
  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync URL query params when clicking Navbar category links
  useEffect(() => {
    const cat = searchParams.get('category');
    const q = searchParams.get('search') || '';
    setFilters((prev) => ({
      ...prev,
      selectedCategories: cat ? [cat] : [],
      searchQuery: q,
    }));
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.processor.toLowerCase().includes(q) ||
          p.graphics.toLowerCase().includes(q) ||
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
        (p) =>
          p.discountedPrice >= filters.priceRange[0] && p.discountedPrice <= filters.priceRange[1]
      );
    }

    if (filters.selectedProcessors.length > 0) {
      result = result.filter((p) =>
        filters.selectedProcessors.some((pr) =>
          p.processor.toLowerCase().includes(pr.replace('Intel ', '').replace('AMD ', '').toLowerCase())
        )
      );
    }

    if (filters.selectedRam.length > 0) {
      result = result.filter((p) => filters.selectedRam.some((r) => p.ram.includes(r)));
    }

    if (filters.selectedStorage.length > 0) {
      result = result.filter((p) =>
        filters.selectedStorage.some((s) => p.storage.includes(s.split(' ')[0]))
      );
    }

    if (filters.selectedGraphics.length > 0) {
      result = result.filter((p) =>
        filters.selectedGraphics.some((g) =>
          p.graphics.toLowerCase().includes(g.replace('NVIDIA ', '').toLowerCase())
        )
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
    (filters.priceRange[1] !== Infinity ? 1 : 0);

  return (
    <SectionContainer>
      <div className="py-8 lg:py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-white/[0.06]">
          <div>
            <div className="flex items-center gap-2 font-telemetry-badge text-[10px] text-outline uppercase tracking-widest mb-1">
              <Link to="/" className="hover:text-primary">
                Showroom Vault
              </Link>
              <span>/</span>
              <span className="text-primary-container">Hardware Catalog</span>
            </div>
            <h1 className="font-display text-headline-xl-mobile md:text-headline-xl font-bold text-primary">
              Showroom Hardware Fleet
            </h1>
            <p className="font-telemetry-data text-[13px] text-on-surface-variant mt-1">
              {sortedProducts.length} precision-tuned rigs deployed in stock
            </p>
          </div>
          <Link to="/compare" className="btn-outline btn-sm w-fit">
            <GitCompareArrows className="w-4 h-4" />
            Compare in Silicon Arena
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-28">
              <ProductFilters filters={filters} onChange={setFilters} />
            </div>
          </aside>

          {/* Main Grid */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <ProductSearch
                  value={filters.searchQuery}
                  onChange={(value) => setFilters({ ...filters, searchQuery: value })}
                />
              </div>
              <div className="flex gap-3 items-start">
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(true)}
                  className="lg:hidden btn-secondary btn-sm"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                </button>
                <ProductSort value={sortBy} onChange={(v) => setSortBy(v as SortOption)} />
              </div>
            </div>

            {sortedProducts.length === 0 ? (
              <div className="py-20 text-center bg-surface-container-low/60 rounded-xl border border-white/[0.06]">
                <p className="font-headline-md text-primary mb-2">No matching rigs found</p>
                <p className="font-body-md text-on-surface-variant mb-6">
                  Try adjusting your telemetry filters or search query.
                </p>
                <button type="button" onClick={handleClearFilters} className="btn-primary">
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} size="md" showButtons={true} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setIsMobileFiltersOpen(false)}
          />
          <motion.div
            className="absolute right-0 top-0 h-full w-full max-w-sm bg-surface-container-low border-l border-white/[0.08] overflow-y-auto"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
          >
            <div className="sticky top-0 bg-surface-container-lowest border-b border-white/[0.08] p-4 flex items-center justify-between z-10">
              <h2 className="font-headline-sm font-bold text-primary">Telemetry Filters</h2>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-2 rounded-lg text-on-surface-variant hover:text-primary"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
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
