import type { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
}

export function SectionContainer({ children, className = '' }: SectionProps) {
  return <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionTitle({ children, className = '' }: SectionProps) {
  return <h2 className={`font-display text-display-md font-bold mb-2 text-text-primary ${className}`}>{children}</h2>;
}

export function SectionSubtitle({ children, className = '' }: SectionProps) {
  return <p className={`text-body-lg text-text-secondary mb-8 max-w-2xl ${className}`}>{children}</p>;
}
