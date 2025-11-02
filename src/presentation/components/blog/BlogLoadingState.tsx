'use client';

import styles from './BlogLoadingState.module.scss';

export function BlogLoadingState() {
  return (
    <div className={styles.loading}>
      <div className={styles.loading__spinner}></div>
      <p className={styles.loading__text}>Loading blog posts...</p>
    </div>
  );
}

