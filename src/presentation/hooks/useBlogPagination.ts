'use client';

import { useState, useCallback, useMemo } from 'react';
import { BlogPost } from '@/domain/entities/BlogPost';
import { DEFAULT_POSTS_PER_PAGE } from '@/shared/constants';

interface UseBlogPaginationProps {
  posts: BlogPost[];
  initialPage?: number;
}

interface UseBlogPaginationReturn {
  currentPage: number;
  totalPosts: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  currentPagePosts: BlogPost[];
  setCurrentPage: (page: number) => void;
  handlePageChange: (page: number) => void;
}

export function useBlogPagination({
  posts,
  initialPage = 1,
}: UseBlogPaginationProps): UseBlogPaginationReturn {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const postsPerPage = DEFAULT_POSTS_PER_PAGE;

  const totalPosts = posts.length;
  const totalPages = Math.ceil(totalPosts / postsPerPage);
  const validatedPage = Math.max(1, Math.min(currentPage, totalPages || 1));
  const startIndex = (validatedPage - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;

  const currentPagePosts = useMemo(() => {
    return posts.slice(startIndex, endIndex);
  }, [posts, startIndex, endIndex]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);


  return {
    currentPage,
    totalPosts,
    totalPages,
    startIndex,
    endIndex,
    currentPagePosts,
    setCurrentPage,
    handlePageChange,
  };
}

