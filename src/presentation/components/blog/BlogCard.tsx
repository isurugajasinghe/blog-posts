'use client';

import { BlogPost } from '@/domain/entities/BlogPost';
import { BLOG_API_BASE_URL } from '@/shared/constants';
import styles from './BlogCard.module.scss';

interface BlogCardProps {
  readonly post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const formattedDate = new Date(post.publication_date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const imageUrl = post.cover?.formats?.medium?.url || post.cover?.url;
  const imageAlt = post.cover?.alternativeText || post.title;

  const authorName = post.author?.full_name || 'VIKTOR';

  const categories = post.blogpost_categories || [];
  const disciplines = post.blogpost_disciplines || [];
  const allTags = [
    ...categories.map(cat => ({ ...cat, type: 'category' as const })),
    ...disciplines.map(disc => ({ ...disc, type: 'discipline' as const }))
  ].slice(0, 3);

  const primaryCategory = categories[0]?.name || disciplines[0]?.name || 'Article';

  return (
    <article className={styles.blogCard}>
      <div className={styles.blogCard__link}>
        <div className={styles.blogCard__imageContainer}>
          {imageUrl ? (
            <img
              src={`${BLOG_API_BASE_URL}${imageUrl}`}
              alt={imageAlt}
              className={styles.blogCard__image}
            />
          ) : (
            <div className={styles.blogCard__imagePlaceholder}>
              <span>No Image</span>
            </div>
          )}
          <div className={styles.blogCard__category}>
            {primaryCategory}
          </div>
        </div>

        <div className={styles.blogCard__content}>
          <div className={styles.blogCard__meta}>
            <span className={styles.blogCard__author}>{authorName}</span>
            <span className={styles.blogCard__separator}>•</span>
            <span className={styles.blogCard__date}>{formattedDate}</span>
          </div>

          <h2 className={styles.blogCard__title}>{post.title}</h2>

          <p className={styles.blogCard__excerpt}>
            {post.excerpt.replaceAll('\n', ' ').trim()}
          </p>

          {allTags.length > 0 && (
            <div className={styles.blogCard__tags}>
              {allTags.map((tag) => (
                <span key={`${tag.type}-${tag.slug}`} className={styles.blogCard__tag}>
                  {tag.name}
                </span>
              ))}
            </div>
          )}

          <div className={styles.blogCard__readMore}>
            <span>Read more →</span>
          </div>
        </div>
      </div>
    </article>
  );
}