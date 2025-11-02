import { all } from 'redux-saga/effects';
import { watchBlogSaga } from './blogSaga';

export function* rootSaga() {
  yield all([
    watchBlogSaga(),
  ]);
}

