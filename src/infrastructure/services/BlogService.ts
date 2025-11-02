import { BaseApiService } from '../http';
import { Result } from '@/shared/types';
import { BlogPost } from '@/domain/entities/BlogPost';
import { BLOG_API_BASE_URL, BLOG_API_ENDPOINTS } from '@/shared/constants';

export class BlogService extends BaseApiService {
  constructor() {
    super(BLOG_API_BASE_URL);
  }

  async getBlogPosts(
    sortBy?: string, 
    search?: string, 
    categoryId?: string, 
    authorId?: string
  ): Promise<Result<BlogPost[]>> {
    const params = new URLSearchParams();
    if (sortBy) params.append('_sort', sortBy);
    if (search) params.append('title_contains', search);
    if (categoryId) params.append('blogpost_categories.id', categoryId);
    if (authorId) params.append('author.id', authorId);
    
    const url = params.toString() 
      ? `${BLOG_API_ENDPOINTS.LIST}?${params.toString()}`
      : BLOG_API_ENDPOINTS.LIST;
    return this.get<BlogPost[]>(url);
  }

  async getBlogCategories(): Promise<Result<Array<{ id: number; name: string; slug: string }>>> {
    return this.get<Array<{ id: number; name: string; slug: string }>>(`${BLOG_API_BASE_URL}/blogpost-categories`);
  }

  async getAuthors(): Promise<Result<Array<{ id: number; full_name: string }>>> {
    return this.get<Array<{ id: number; full_name: string }>>(`${BLOG_API_BASE_URL}/authors`);
  }
}

export const blogService = new BlogService();

