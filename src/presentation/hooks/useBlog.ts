import { useAppSelector } from '@/infrastructure/store';
import {
  selectBlogPosts,
  selectBlogPostsLoading,
  selectBlogPostsError,
  selectBlogPostsCount,
  selectBlogTotalCount,
  selectBlogCategories,
  selectBlogCategoriesLoading,
  selectAuthors,
  selectAuthorsLoading,
} from '@/infrastructure/store/selectors';

export function useBlogPosts() {
  const posts = useAppSelector(selectBlogPosts);
  const categories = useAppSelector(selectBlogCategories);
  const authors = useAppSelector(selectAuthors);
  const loading = useAppSelector(selectBlogPostsLoading);
  const categoriesLoading = useAppSelector(selectBlogCategoriesLoading);
  const authorsLoading = useAppSelector(selectAuthorsLoading);
  const error = useAppSelector(selectBlogPostsError);
  const count = useAppSelector(selectBlogPostsCount);
  const totalCount = useAppSelector(selectBlogTotalCount);

  return {
    posts,
    categories,
    authors,
    loading,
    categoriesLoading,
    authorsLoading,
    error,
    count,
    totalCount,
  };
}

