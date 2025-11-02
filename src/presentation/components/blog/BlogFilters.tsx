'use client';

import { useBlogContext } from '@/presentation/contexts';
import { BlogSortOrder } from '@/shared/constants';
import styles from './BlogFilters.module.scss';

export function BlogFilters() {
  const {
    categories,
    authors,
    selectedCategoryId,
    selectedAuthorId,
    sortBy,
    handleCategoryChange,
    handleAuthorChange,
    handleSortChange,
  } = useBlogContext();

  return (
    <div className={styles.filters}>
      <div className={styles.filters__control}>
        <select
          id="category"
          value={selectedCategoryId}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className={styles.filters__select}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id.toString()}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.filters__control}>
        <select
          id="author"
          value={selectedAuthorId}
          onChange={(e) => handleAuthorChange(e.target.value)}
          className={styles.filters__select}
        >
          <option value="">All Authors</option>
          {authors.map((author) => (
            <option key={author.id} value={author.id.toString()}>
              {author.full_name}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.filters__control}>
        <select
          id="sortBy"
          value={sortBy}
          onChange={(e) => handleSortChange(e.target.value)}
          className={styles.filters__select}
        >
          <option value={BlogSortOrder.NEWEST_FIRST}>Newest First</option>
          <option value={BlogSortOrder.OLDEST_FIRST}>Oldest First</option>
        </select>
      </div>
    </div>
  );
}
