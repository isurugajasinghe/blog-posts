export interface BlogPostAuthor {
  id: number;
  full_name: string;
  avatar?: {
    url: string;
    formats?: {
      thumbnail?: {
        url: string;
      };
    };
  };
}

export interface BlogPostCover {
  id: number;
  url: string;
  alternativeText?: string;
  formats?: {
    thumbnail?: { url: string };
    small?: { url: string };
    medium?: { url: string };
    large?: { url: string };
  };
}

export interface BlogPostCategory {
  id: number;
  name: string;
  slug: string;
}

export interface BlogPostDiscipline {
  id: number;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  body?: string;
  intro?: string;
  author: BlogPostAuthor;
  slug: string;
  publication_date: string;
  is_long_post: boolean;
  meta_title?: string;
  meta_description?: string;
  published_at: string;
  created_at: string;
  updated_at: string;
  cover?: BlogPostCover;
  blogpost_categories: BlogPostCategory[];
  blogpost_disciplines: BlogPostDiscipline[];
}

