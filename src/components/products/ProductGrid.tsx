import React from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from '@/types/product';
import { products as allProducts } from '@/utils/productData';

interface ProductGridProps {
  products?: Product[];
}

export function ProductGrid({ products }: ProductGridProps = {}) {
  const productList = products || allProducts;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {productList.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          size="md"
          showButtons={true}
        />
      ))}
    </div>
  );
}