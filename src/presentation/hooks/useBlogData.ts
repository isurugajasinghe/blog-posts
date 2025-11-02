'use client';

import { useEffect, useCallback } from 'react';
import { useAppDispatch } from '@/infrastructure/store';
import { 
  fetchBlogPostsRequest, 
  fetchBlogCategoriesRequest, 
  fetchAuthorsRequest 
} from '@/infrastructure/store/slices/blogSlice';
import { useBlogPosts } from './useBlog';

interface UseBlogDataProps {
  sortBy: string;
  searchQuery: string;
  selectedCategoryId: string;
  selectedAuthorId: string;
}

interface UseBlogDataReturn {
  posts: ReturnType<typeof useBlogPosts>['posts'];
  categories: ReturnType<typeof useBlogPosts>['categories'];
  authors: ReturnType<typeof useBlogPosts>['authors'];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useBlogData({
  sortBy,
  searchQuery,
  selectedCategoryId,
  selectedAuthorId,
}: UseBlogDataProps): UseBlogDataReturn {
  const dispatch = useAppDispatch();
  const { posts, categories, authors, loading, error } = useBlogPosts();

  useEffect(() => {
    dispatch(fetchBlogCategoriesRequest());
    dispatch(fetchAuthorsRequest());
  }, []);

  useEffect(() => {
    dispatch(fetchBlogPostsRequest({ 
      sortBy, 
      search: searchQuery, 
      categoryId: selectedCategoryId, 
      authorId: selectedAuthorId 
    }));
  }, [sortBy, searchQuery, selectedCategoryId, selectedAuthorId]);

  const refetch = useCallback(() => {
    dispatch(fetchBlogPostsRequest({ 
      sortBy, 
      search: searchQuery, 
      categoryId: selectedCategoryId, 
      authorId: selectedAuthorId 
    }));
  }, [sortBy, searchQuery, selectedCategoryId, selectedAuthorId]);

  return {
    posts,
    categories,
    authors,
    loading,
    error,
    refetch,
  };
}

