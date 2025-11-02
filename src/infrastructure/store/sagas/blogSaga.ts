import { call, put, takeLatest } from 'redux-saga/effects';
import { PayloadAction } from '@reduxjs/toolkit';
import {
  fetchBlogPostsRequest,
  fetchBlogPostsSuccess,
  fetchBlogPostsFailure,
  fetchBlogCategoriesRequest,
  fetchBlogCategoriesSuccess,
  fetchBlogCategoriesFailure,
  fetchAuthorsRequest,
  fetchAuthorsSuccess,
  fetchAuthorsFailure,
  BlogCategory,
  BlogAuthor,
} from '../slices/blogSlice';
import { blogService } from '@/infrastructure/services';
import { Result } from '@/shared/types';
import { BlogPost } from '@/domain/entities/BlogPost';

function* fetchBlogPostsSaga(action: PayloadAction<{ 
  sortBy?: string; 
  search?: string; 
  categoryId?: string; 
  authorId?: string;
}>) {
  try {
    const { sortBy, search, categoryId, authorId } = action.payload;
    const result: Result<BlogPost[]> = yield call([blogService, 'getBlogPosts'], sortBy, search, categoryId, authorId);
    
    if (result.success) {
      yield put(fetchBlogPostsSuccess(result.data));
    } else {
      yield put(fetchBlogPostsFailure(result.error.message));
    }
  } catch (error) {
    yield put(
      fetchBlogPostsFailure(error instanceof Error ? error.message : 'Failed to fetch blog posts')
    );
  }
}

function* fetchBlogCategoriesSaga() {
  try {
    const result: Result<BlogCategory[]> = yield call([blogService, 'getBlogCategories']);
    
    if (result.success) {
      yield put(fetchBlogCategoriesSuccess(result.data));
    } else {
      yield put(fetchBlogCategoriesFailure());
    }
  } catch (error) {
    yield put(fetchBlogCategoriesFailure());
  }
}

function* fetchAuthorsSaga() {
  try {
    const result: Result<BlogAuthor[]> = yield call([blogService, 'getAuthors']);
    
    if (result.success) {
      yield put(fetchAuthorsSuccess(result.data));
    } else {
      yield put(fetchAuthorsFailure());
    }
  } catch (error) {
    yield put(fetchAuthorsFailure());
  }
}

export function* watchBlogSaga() {
  yield takeLatest(fetchBlogPostsRequest.type, fetchBlogPostsSaga);
  yield takeLatest(fetchBlogCategoriesRequest.type, fetchBlogCategoriesSaga);
  yield takeLatest(fetchAuthorsRequest.type, fetchAuthorsSaga);
}

