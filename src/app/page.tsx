import { redirect } from 'next/navigation';
import { BLOG_ROUTES } from '@/shared/constants';

export default function HomePage() {
  redirect(BLOG_ROUTES.LIST);
}
