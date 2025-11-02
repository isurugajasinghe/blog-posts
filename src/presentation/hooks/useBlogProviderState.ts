'use client';

import { useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  useBlogData, 
  useBlogFilters, 
  useBlogPagination, 
  useBlogUrlSync 
} from '@/presentation/hooks';
import { BlogPost } from '@/domain/entities/BlogPost';
import { DEFAULT_BLOG_SORT } from '@/shared/constants';

export interface BlogProviderState {
  posts: BlogPost[];
  categories: Array<{ id: number; name: string }>;
  authors: Array<{ id: number; full_name: string }>;
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPosts: number;
  totalPages: number;
  currentPagePosts: BlogPost[];
  startIndex: number;
  endIndex: number;
  sortBy: string;
  searchQuery: string;
  selectedCategoryId: string;
  selectedAuthorId: string;
  handlePageChange: (page: number) => void;
  handleSortChange: (value: string) => void;
  handleSearchChange: (value: string) => void;
  handleCategoryChange: (value: string) => void;
  handleAuthorChange: (value: string) => void;
  retryFetch: () => void;
}

export function useBlogProviderState(): BlogProviderState {
  const searchParams = useSearchParams();
  
  const pageFromUrl = Number(searchParams.get('page')) || 1;
  const sortByFromUrl = searchParams.get('sort') || DEFAULT_BLOG_SORT;
  const searchFromUrl = searchParams.get('search') || '';
  const categoryIdFromUrl = searchParams.get('categoryId') || '';
  const authorIdFromUrl = searchParams.get('authorId') || '';

  const filters = useBlogFilters({
    initialSort: sortByFromUrl,
    initialSearch: searchFromUrl,
    initialCategoryId: categoryIdFromUrl,
    initialAuthorId: authorIdFromUrl,
  });

  const { posts, categories, authors, loading, error, refetch } = useBlogData({
    sortBy: filters.sortBy,
    searchQuery: filters.searchQuery,
    selectedCategoryId: filters.selectedCategoryId,
    selectedAuthorId: filters.selectedAuthorId,
  });

  const pagination = useBlogPagination({
    posts,
    initialPage: pageFromUrl,
  });

  useBlogUrlSync({
    currentPage: pagination.currentPage,
    totalPages: pagination.totalPages,
    sortBy: filters.sortBy,
    searchQuery: filters.searchQuery,
    selectedCategoryId: filters.selectedCategoryId,
    selectedAuthorId: filters.selectedAuthorId,
    setCurrentPage: pagination.setCurrentPage,
    setSortBy: filters.setSortBy,
    setSearchQuery: filters.setSearchQuery,
    setSelectedCategoryId: filters.setSelectedCategoryId,
    setSelectedAuthorId: filters.setSelectedAuthorId,
    defaultSort: DEFAULT_BLOG_SORT,
  });

  const handleSortChange = useCallback(
    (value: string) => {
      filters.handleSortChange(value, () => pagination.setCurrentPage(1));
    },
    [filters, pagination]
  );

  const handleSearchChange = useCallback(
    (value: string) => {
      filters.handleSearchChange(value, () => pagination.setCurrentPage(1));
    },
    [filters, pagination]
  );

  const handleCategoryChange = useCallback(
    (value: string) => {
      filters.handleCategoryChange(value, () => pagination.setCurrentPage(1));
    },
    [filters, pagination]
  );

  const handleAuthorChange = useCallback(
    (value: string) => {
      filters.handleAuthorChange(value, () => pagination.setCurrentPage(1));
    },
    [filters, pagination]
  );

  return {
    posts,
    categories,
    authors,
    loading,
    error,
    currentPage: pagination.currentPage,
    totalPosts: pagination.totalPosts,
    totalPages: pagination.totalPages,
    currentPagePosts: pagination.currentPagePosts,
    startIndex: pagination.startIndex,
    endIndex: pagination.endIndex,
    sortBy: filters.sortBy,
    searchQuery: filters.searchQuery,
    selectedCategoryId: filters.selectedCategoryId,
    selectedAuthorId: filters.selectedAuthorId,
    handlePageChange: pagination.handlePageChange,
    handleSortChange,
    handleSearchChange,
    handleCategoryChange,
    handleAuthorChange,
    retryFetch: refetch,
  };
}

