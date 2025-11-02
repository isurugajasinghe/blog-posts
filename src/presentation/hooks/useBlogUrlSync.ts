'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { BLOG_ROUTES, DEFAULT_BLOG_SORT } from '@/shared/constants';

interface UseBlogUrlSyncProps {
  currentPage: number;
  totalPages: number;
  sortBy: string;
  searchQuery: string;
  selectedCategoryId: string;
  selectedAuthorId: string;
  setCurrentPage: (page: number) => void;
  setSortBy: (sort: string) => void;
  setSearchQuery: (search: string) => void;
  setSelectedCategoryId: (categoryId: string) => void;
  setSelectedAuthorId: (authorId: string) => void;
  defaultSort?: string;
}

interface UseBlogUrlSyncReturn {
  syncToUrl: () => void;
}

export function useBlogUrlSync({
  currentPage,
  totalPages,
  sortBy,
  searchQuery,
  selectedCategoryId,
  selectedAuthorId,
  setCurrentPage,
  setSortBy,
  setSearchQuery,
  setSelectedCategoryId,
  setSelectedAuthorId,
  defaultSort = DEFAULT_BLOG_SORT,
}: UseBlogUrlSyncProps): UseBlogUrlSyncReturn {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const params = new URLSearchParams();
    params.set('page', currentPage.toString());
    
    if (sortBy !== defaultSort) {
      params.set('sort', sortBy);
    }
    if (searchQuery) {
      params.set('search', searchQuery);
    }
    if (selectedCategoryId) {
      params.set('categoryId', selectedCategoryId);
    }
    if (selectedAuthorId) {
      params.set('authorId', selectedAuthorId);
    }
    
    const queryString = params.toString();
    const newUrl = `${BLOG_ROUTES.LIST}?${queryString}`;
    
    router.push(newUrl, { scroll: false });
  }, [
    currentPage,
    sortBy,
    searchQuery,
    selectedCategoryId,
    selectedAuthorId,
    router,
    defaultSort,
  ]);

  useEffect(() => {
    const pageFromUrl = Number(searchParams.get('page')) || 1;
    const sortByFromUrl = searchParams.get('sort') || defaultSort;
    const searchFromUrl = searchParams.get('search') || '';
    const categoryIdFromUrl = searchParams.get('categoryId') || '';
    const authorIdFromUrl = searchParams.get('authorId') || '';
    
    const validatedPage = totalPages > 0 && pageFromUrl > totalPages 
      ? totalPages 
      : Math.max(1, pageFromUrl);
    
    if (validatedPage !== currentPage) {
      setCurrentPage(validatedPage);
    }
    if (sortByFromUrl !== sortBy) {
      setSortBy(sortByFromUrl);
    }
    if (searchFromUrl !== searchQuery) {
      setSearchQuery(searchFromUrl);
    }
    if (categoryIdFromUrl !== selectedCategoryId) {
      setSelectedCategoryId(categoryIdFromUrl);
    }
    if (authorIdFromUrl !== selectedAuthorId) {
      setSelectedAuthorId(authorIdFromUrl);
    }
  }, [searchParams, totalPages]);

  const syncToUrl = () => {
    const params = new URLSearchParams();
    params.set('page', currentPage.toString());
    
    if (sortBy !== defaultSort) {
      params.set('sort', sortBy);
    }
    if (searchQuery) {
      params.set('search', searchQuery);
    }
    if (selectedCategoryId) {
      params.set('categoryId', selectedCategoryId);
    }
    if (selectedAuthorId) {
      params.set('authorId', selectedAuthorId);
    }
    
    const queryString = params.toString();
    const newUrl = `${BLOG_ROUTES.LIST}?${queryString}`;
    
    router.push(newUrl, { scroll: false });
  };

  return {
    syncToUrl,
  };
}

