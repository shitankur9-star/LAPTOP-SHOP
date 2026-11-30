import React from 'react';
import { SectionContainer } from '@/components/common/Layout';
import { SectionTitle } from '@/components/common/Layout';
import { SectionSubtitle } from '@/components/common/Layout';

export function Blog() {
  return (
    <SectionContainer>
      <SectionTitle>Tech Insights</SectionTitle>
      <SectionSubtitle className="max-w-3xl mx-auto">
        Latest news, reviews, and trends in laptops and computing.
      </SectionSubtitle>
      <div className="mt-8 text-center py-20 text-text-muted">
        <p>Coming soon! Explore our latest tech blog posts here.</p>
      </div>
    </SectionContainer>
  );
}