'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useBlogProviderState, type BlogProviderState } from '@/presentation/hooks';

const BlogContext = createContext<BlogProviderState | undefined>(undefined);

interface BlogProviderProps {
  readonly children: ReactNode;
}

export function BlogProvider({ children }: BlogProviderProps) {
  const value = useBlogProviderState();
  return <BlogContext.Provider value={value}>{children}</BlogContext.Provider>;
}

export function useBlogContext() {
  const context = useContext(BlogContext);
  if (context === undefined) {
    throw new Error('useBlogContext must be used within a BlogProvider');
  }
  return context;
}

