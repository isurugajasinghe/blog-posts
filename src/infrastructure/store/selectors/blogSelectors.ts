import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

const selectBlogState = (state: RootState) => state.blog;

export const selectBlogPosts = createSelector(
  [selectBlogState],
  (state) => state.posts
);

export const selectBlogPostsLoading = createSelector(
  [selectBlogState],
  (state) => state.loading
);

export const selectBlogPostsError = createSelector(
  [selectBlogState],
  (state) => state.error
);

export const selectBlogPostsCount = createSelector(
  [selectBlogPosts],
  (posts) => posts.length
);

export const selectBlogTotalCount = createSelector(
  [selectBlogState],
  (state) => state.totalCount
);

export const selectBlogCategories = createSelector(
  [selectBlogState],
  (state) => state.categories
);

export const selectBlogCategoriesLoading = createSelector(
  [selectBlogState],
  (state) => state.categoriesLoading
);

export const selectAuthors = createSelector(
  [selectBlogState],
  (state) => state.authors
);

export const selectAuthorsLoading = createSelector(
  [selectBlogState],
  (state) => state.authorsLoading
);

export const selectBlogPostsState = createSelector(
  [selectBlogPosts, selectBlogPostsLoading, selectBlogPostsError, selectBlogTotalCount],
  (posts, loading, error, totalCount) => ({
    posts,
    loading,
    error,
    count: posts.length,
    totalCount,
  })
);
