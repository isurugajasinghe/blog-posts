'use client';

import { useState, useCallback } from 'react';
import { DEFAULT_BLOG_SORT } from '@/shared/constants';

interface UseBlogFiltersProps {
  initialSort?: string;
  initialSearch?: string;
  initialCategoryId?: string;
  initialAuthorId?: string;
}

interface UseBlogFiltersReturn {
  sortBy: string;
  searchQuery: string;
  selectedCategoryId: string;
  selectedAuthorId: string;
  setSortBy: (value: string) => void;
  setSearchQuery: (value: string) => void;
  setSelectedCategoryId: (value: string) => void;
  setSelectedAuthorId: (value: string) => void;
  handleSortChange: (value: string, resetPage: () => void) => void;
  handleSearchChange: (value: string, resetPage: () => void) => void;
  handleCategoryChange: (value: string, resetPage: () => void) => void;
  handleAuthorChange: (value: string, resetPage: () => void) => void;
}

export function useBlogFilters({
  initialSort = DEFAULT_BLOG_SORT,
  initialSearch = '',
  initialCategoryId = '',
  initialAuthorId = '',
}: UseBlogFiltersProps = {}): UseBlogFiltersReturn {
  const [sortBy, setSortBy] = useState(initialSort);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategoryId, setSelectedCategoryId] = useState(initialCategoryId);
  const [selectedAuthorId, setSelectedAuthorId] = useState(initialAuthorId);

  const handleSortChange = useCallback((value: string, resetPage: () => void) => {
    setSortBy(value);
    resetPage();
  }, []);

  const handleSearchChange = useCallback((value: string, resetPage: () => void) => {
    setSearchQuery(value);
    resetPage();
  }, []);

  const handleCategoryChange = useCallback((value: string, resetPage: () => void) => {
    setSelectedCategoryId(value);
    resetPage();
  }, []);

  const handleAuthorChange = useCallback((value: string, resetPage: () => void) => {
    setSelectedAuthorId(value);
    resetPage();
  }, []);

  return {
    sortBy,
    searchQuery,
    selectedCategoryId,
    selectedAuthorId,
    setSortBy,
    setSearchQuery,
    setSelectedCategoryId,
    setSelectedAuthorId,
    handleSortChange,
    handleSearchChange,
    handleCategoryChange,
    handleAuthorChange,
  };
}

