export const BLOG_API_BASE_URL = process.env.NEXT_PUBLIC_BLOG_API_URL;

export const BLOG_ROUTES = {
  LIST: '/blog',
} as const;

export const BLOG_API_ENDPOINTS = {
  LIST: '/blogposts',
} as const;

export enum BlogSortOrder {
  NEWEST_FIRST = 'publication_date:DESC',
  OLDEST_FIRST = 'publication_date:ASC',
}

export const DEFAULT_BLOG_SORT = BlogSortOrder.NEWEST_FIRST;
export const DEFAULT_POSTS_PER_PAGE = 6;

