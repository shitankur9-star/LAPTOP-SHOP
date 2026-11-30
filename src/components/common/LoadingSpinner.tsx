import React from 'react';
import { classNames } from '@/utils/formatters';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  color?: 'primary' | 'secondary' | 'white';
}

export function LoadingSpinner({ size = 'md', className, color = 'primary' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
    xl: 'w-16 h-16 border-4',
  };

  const colorClasses = {
    primary: 'border-primary-500 border-t-transparent',
    secondary: 'border-secondary-500 border-t-transparent',
    white: 'border-white border-t-transparent',
  };

  return (
    <svg
      className={classNames('animate-spin', sizeClasses[size], colorClasses[color], className)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="status"
      aria-label="Loading"
    >
      <circle cx="12" cy="12" r="10" strokeWidth="3" />
    </svg>
  );
}

export function LoadingSkeleton({ className, variant = 'text' }: { className?: string; variant?: 'text' | 'card' | 'circle' | 'rect' }) {
  const baseClass = 'bg-gradient-to-r from-background-tertiary via-background-card to-background-tertiary bg-[length:200%_100%] animate-shimmer rounded';

  const variantClasses = {
    text: 'h-4 w-full',
    card: 'h-64 w-full rounded-2xl',
    circle: 'h-12 w-12 rounded-full',
    rect: 'h-20 w-full rounded-xl',
  };

  return <div className={classNames(baseClass, variantClasses[variant], className)} />;
}

export function ProductCardSkeleton() {
  return (
    <div className="card group">
      <LoadingSkeleton variant="card" className="aspect-[4/3]" />
      <div className="p-4 space-y-3">
        <LoadingSkeleton variant="text" className="h-5 w-1/4" />
        <LoadingSkeleton variant="text" className="h-6 w-3/4" />
        <LoadingSkeleton variant="text" className="h-4 w-1/2" />
        <div className="flex items-center gap-2">
          <LoadingSkeleton variant="text" className="h-6 w-20" />
          <LoadingSkeleton variant="text" className="h-5 w-16 opacity-50 line-through" />
        </div>
        <LoadingSkeleton variant="rect" className="h-10" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="section-container py-12 space-y-8">
      <div className="flex items-center justify-between">
        <LoadingSkeleton variant="text" className="h-8 w-48" />
        <LoadingSkeleton variant="text" className="h-10 w-32" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}