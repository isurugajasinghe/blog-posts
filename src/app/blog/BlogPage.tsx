'use client';

import { Suspense } from 'react';
import { BlogProvider } from '@/presentation/contexts';
import { BlogList, BlogLoadingState } from '@/presentation/components/blog';

function BlogContent() {
  return (
    <BlogProvider>
      <BlogList />
    </BlogProvider>
  );
}

export function BlogPage() {
  return (
    <Suspense fallback={<BlogLoadingState />}>
      <BlogContent />
    </Suspense>
  );
}

