import type { ByPost } from '@/lib/byBlog';

/** Карточка статьи taopost.by: в списке и в «Читайте также». */
export default function ByPostTile({ post, level = 3 }: { post: ByPost; level?: 2 | 3 }) {
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <a className="jTile" href={`/blog/${post.slug}`}>
      <div className="jCover"><span className={`object o-${post.icon}`} aria-hidden="true" /></div>
      <div className="jMeta"><span>{post.topic}</span><span>{post.readTime} чтения</span></div>
      <H>{post.title}</H>
    </a>
  );
}
