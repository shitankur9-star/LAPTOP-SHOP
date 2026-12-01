import React from 'react';
import { classNames } from '@/utils/formatters';

export function SectionContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={classNames('max-w-7xl mx-auto px-4 sm:px-6 lg:px-margin', className)}>
      {children}
    </div>
  );
}

export function SectionTitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={classNames(
        'font-display text-headline-xl-mobile md:text-headline-xl font-bold mb-2 text-primary tracking-tight',
        className
      )}
    >
      {children}
    </h2>
  );
}

export function SectionSubtitle({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={classNames('font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-2xl', className)}>
      {children}
    </p>
  );
}
