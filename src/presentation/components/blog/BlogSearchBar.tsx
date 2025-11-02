'use client';

import { useBlogContext } from '@/presentation/contexts';
import styles from './BlogSearchBar.module.scss';

export function BlogSearchBar() {
  const { searchQuery, handleSearchChange } = useBlogContext();

  return (
    <div className={styles.searchBar}>
      <div className={styles.searchBar__inputWrapper}>
        <input
          type="text"
          placeholder="Search blog posts..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className={styles.searchBar__input}
        />
        {searchQuery && (
          <button
            onClick={() => handleSearchChange('')}
            className={styles.searchBar__clear}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}