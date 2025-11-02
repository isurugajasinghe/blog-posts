'use client';

import { useBlogContext } from '@/presentation/contexts';
import { BlogHeader } from './BlogHeader';
import { BlogSearchBar } from './BlogSearchBar';
import { BlogFilters } from './BlogFilters';
import { BlogInfoBar } from './BlogInfoBar';
import { BlogPostsGrid } from './BlogPostsGrid';
import { BlogPagination } from './BlogPagination';
import { BlogLoadingState } from './BlogLoadingState';
import { BlogErrorState } from './BlogErrorState';
import styles from './BlogList.module.scss';

export function BlogList() {
  const { loading, error, posts } = useBlogContext();

  return (
    <div className={styles.blogList}>
      <div className={styles.blogList__container}>
        <BlogHeader />

        <div className={styles.blogList__filtersRow}>
          <BlogSearchBar />
          <BlogFilters />
        </div>

        <BlogInfoBar />

        {loading && posts.length === 0 ? (
          <BlogLoadingState />
        ) : error && posts.length === 0 ? (
          <BlogErrorState />
        ) : (
          <>
            <BlogPostsGrid />
            <BlogPagination />
          </>
        )}
      </div>
    </div>
  );
}
