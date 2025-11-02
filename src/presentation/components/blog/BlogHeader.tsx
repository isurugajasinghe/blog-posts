'use client';

import styles from './BlogHeader.module.scss';

export function BlogHeader() {
  return (
    <div className={styles.blogHeader}>
      <h1 className={styles.blogHeader__title}>Blog Posts</h1>
    </div>
  );
}

