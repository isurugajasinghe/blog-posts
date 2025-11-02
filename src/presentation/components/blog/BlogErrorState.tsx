'use client';

import { useBlogContext } from '@/presentation/contexts';
import styles from './BlogErrorState.module.scss';

export function BlogErrorState() {
  const { error, retryFetch } = useBlogContext();

  return (
    <div className={styles.error}>
      <h2 className={styles.error__title}>Error Loading Posts</h2>
      <p className={styles.error__message}>{error}</p>
      <button 
        onClick={retryFetch} 
        className={styles.error__button}
      >
        Try Again
      </button>
    </div>
  );
}