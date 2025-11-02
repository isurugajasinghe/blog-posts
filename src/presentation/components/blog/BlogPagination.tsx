'use client';

import { Pagination, ConfigProvider } from 'antd';
import { useBlogContext } from '@/presentation/contexts';
import { DEFAULT_POSTS_PER_PAGE } from '@/shared/constants';
import styles from './BlogPagination.module.scss';

const paginationTheme = {
  components: {
    Pagination: {
      itemSize: 40,
      itemSizeSM: 32,
      borderRadius: 6,
      colorPrimary: 'var(--color-primary-active)',
      colorPrimaryHover: 'var(--color-primary-active-hover)',
      colorBgContainer: 'var(--background)',
      colorText: 'var(--foreground)',
      colorBorder: 'var(--border-light)',
      colorBorderSecondary: 'var(--border-primary)',
    },
  },
};

export function BlogPagination() {
  const {
    currentPage,
    totalPosts,
    handlePageChange,
  } = useBlogContext();

  if (totalPosts === 0) {
    return null;
  }

  return (
    <div className={styles.pagination}>
      <ConfigProvider theme={paginationTheme}>
        <div className={styles.pagination__desktop}>
          <Pagination
            current={currentPage}
            total={totalPosts}
            pageSize={DEFAULT_POSTS_PER_PAGE}
            onChange={handlePageChange}
            showSizeChanger={false}
            showQuickJumper={false}
            showTotal={(total, range) => 
              `${range[0]}-${range[1]} of ${total} posts`
            }
            responsive={false}
          />
        </div>

        <div className={styles.pagination__mobile}>
          <Pagination
            current={currentPage}
            total={totalPosts}
            pageSize={DEFAULT_POSTS_PER_PAGE}
            onChange={handlePageChange}
            showSizeChanger={false}
            showQuickJumper={false}
            simple={true}
            responsive={false}
          />
        </div>
      </ConfigProvider>
    </div>
  );
}