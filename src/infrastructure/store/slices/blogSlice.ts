import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BlogPost } from '@/domain/entities/BlogPost';

export interface BlogCategory {
  id: number;
  name: string;
  slug: string;
}

export interface BlogAuthor {
  id: number;
  full_name: string;
}

interface BlogState {
  posts: BlogPost[];
  categories: BlogCategory[];
  authors: BlogAuthor[];
  loading: boolean;
  categoriesLoading: boolean;
  authorsLoading: boolean;
  error: string | null;
  totalCount: number | null;
}

const initialState: BlogState = {
  posts: [],
  categories: [],
  authors: [],
  loading: false,
  categoriesLoading: false,
  authorsLoading: false,
  error: null,
  totalCount: null,
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    fetchBlogPostsRequest: (state, _action: PayloadAction<{ 
      sortBy?: string; 
      search?: string; 
      categoryId?: string; 
      authorId?: string;
    }>) => {
      state.loading = true;
      state.error = null;
    },
    fetchBlogPostsSuccess: (state, action: PayloadAction<BlogPost[]>) => {
      state.loading = false;
      state.posts = action.payload;
      if (action.payload.length > 0) {
        state.totalCount = action.payload.length;
      }
    },
    fetchBlogPostsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    setTotalCount: (state, action: PayloadAction<number>) => {
      state.totalCount = action.payload;
    },
    fetchBlogCategoriesRequest: (state) => {
      state.categoriesLoading = true;
    },
    fetchBlogCategoriesSuccess: (state, action: PayloadAction<BlogCategory[]>) => {
      state.categoriesLoading = false;
      state.categories = action.payload;
    },
    fetchBlogCategoriesFailure: (state) => {
      state.categoriesLoading = false;
    },
    fetchAuthorsRequest: (state) => {
      state.authorsLoading = true;
    },
    fetchAuthorsSuccess: (state, action: PayloadAction<BlogAuthor[]>) => {
      state.authorsLoading = false;
      state.authors = action.payload;
    },
    fetchAuthorsFailure: (state) => {
      state.authorsLoading = false;
    },
  },
});

export const {
  fetchBlogPostsRequest,
  fetchBlogPostsSuccess,
  fetchBlogPostsFailure,
  setTotalCount,
  fetchBlogCategoriesRequest,
  fetchBlogCategoriesSuccess,
  fetchBlogCategoriesFailure,
  fetchAuthorsRequest,
  fetchAuthorsSuccess,
  fetchAuthorsFailure,
} = blogSlice.actions;

export default blogSlice.reducer;
