'use client';

import { useBlogContext } from '@/presentation/contexts';
import { BlogCard } from './BlogCard';
import styles from './BlogPostsGrid.module.scss';

export function BlogPostsGrid() {
  const { currentPagePosts } = useBlogContext();

  if (currentPagePosts.length === 0) {
    return null;
  }

  return (
    <div className={styles.grid}>
      {currentPagePosts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}

