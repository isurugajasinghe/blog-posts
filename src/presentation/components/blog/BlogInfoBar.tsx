'use client';

import { useBlogContext } from '@/presentation/contexts';
import styles from './BlogInfoBar.module.scss';

export function BlogInfoBar() {
  const {
    loading,
    posts,
    currentPage,
    totalPages,
    totalPosts,
    startIndex,
    endIndex,
  } = useBlogContext();

  return (
    <div className={styles.infoBar}>
      <p className={styles.infoBar__text}>
        {loading ? (
          'Loading...'
        ) : posts.length > 0 ? (
          <>
            Showing {startIndex + 1}-{Math.min(endIndex, totalPosts)} of {totalPosts} posts
            {currentPage > 1 && <span> • Page {currentPage} of {totalPages}</span>}
          </>
        ) : (
          'No blog posts available'
        )}
      </p>
    </div>
  );
}

