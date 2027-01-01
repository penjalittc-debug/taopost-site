/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7: обычные ссылки, как на taopost.ru */
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ByEnd, FaqJson, Json, byMeta } from '@/components/by/blocks';
import ByPostTile from '@/components/by/ByPostTile';
import StoryToc from '@/components/a7/inner/StoryToc';
import TocDetails from '@/components/a7/inner/TocDetails';
import { IBack, IUp } from '@/components/a7/icons';
import { BY_ORIGIN, BY_REGISTER } from '@/lib/by';
import { BY_POSTS } from '@/lib/byBlog';
import { getBynPer100, getCnyRate } from '@/lib/byRates';

// Статья taopost.by. Тексты — lib/byBlog.ts, оформление — экран статьи A7, как в блоге taopost.ru.
type Props = { params: Promise<{ slug: string }> };
const find = (slug: string) => BY_POSTS.find((p) => p.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => BY_POSTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = find((await params).slug);
  if (!post) return {};
  const meta = byMeta(`/blog/${post.slug}`, `${post.metaTitle} | TaoPost`, post.description);
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article' } };
}

export default async function Page({ params }: Props) {
  const post = find((await params).slug);
  if (!post) notFound();
  const [byn, cny] = await Promise.all([getBynPer100(), getCnyRate()]);
  const url = `${BY_ORIGIN}/blog/${post.slug}`;

  // Подзаголовки получают якоря topic-N для оглавления «В статье».
  const toc: string[] = [];
  const faqHtml = `<h2>Частые вопросы</h2>${post.faq.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('')}`;
  const html = (post.content({ byn, cny }) + faqHtml).replace(/<h2>([\s\S]*?)<\/h2>/g, (_m, inner: string) => {
    toc.push(inner);
    return `<h2 id="topic-${toc.length - 1}">${inner}</h2>`;
  });
  const org = { '@type': 'Organization', name: 'TaoPost', url: BY_ORIGIN, logo: { '@type': 'ImageObject', url: `${BY_ORIGIN}/logo.png` } };
  const register = (place: string) => (
    <a href={`${BY_REGISTER}&utm_campaign=${post.slug}`} className="btn" target="_blank" rel="noopener noreferrer"
      data-ym-goal="cabinet_click" data-ym-params={`{"place":"by_article_${place}","slug":"${post.slug}"}`}>Получить адрес склада <IUp /></a>
  );

  return (
    <main>
      <Json data={{
        '@context': 'https://schema.org', '@type': 'Article',
        headline: post.title, description: post.description, image: `${BY_ORIGIN}/og-by.png`, inLanguage: 'ru-BY',
        author: org, publisher: org, datePublished: post.isoDate, dateModified: post.isoDate, url, mainEntityOfPage: url,
      }} />
      <Json data={{
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Главная', item: BY_ORIGIN },
          { '@type': 'ListItem', position: 2, name: 'Статьи', item: `${BY_ORIGIN}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      }} />
      <FaqJson items={post.faq} />
      <div className="wrap sub public journal byJournal">
        <div className="subnav"><a href="/blog" className="crumb"><IBack /> Все статьи</a></div>
        <div id="reader">
          <div className="jIntro">
            <div>
              <div className="jMeta"><span>{post.topic}</span><span>{post.readTime} чтения</span></div>
              <h1 tabIndex={-1}>{post.title}</h1>
              <time dateTime={post.isoDate}>{post.date}</time>
            </div>
            <div className="jStoryPic"><span className={`object o-${post.icon}`} aria-hidden="true" /></div>
          </div>
          <div className="jReading">
            <aside>
              <TocDetails><summary>В статье</summary><StoryToc items={toc} /></TocDetails>
              {register('toc')}
            </aside>
            <article id="storyBody">
              <div dangerouslySetInnerHTML={{ __html: html }} />
              <div className="jEnd"><a href="/blog" className="textlink"><IBack /> Все статьи</a>{register('end')}</div>
            </article>
          </div>
          <div className="jBar"><h2>Читайте также</h2></div>
          <div className="jList">{BY_POSTS.filter((p) => p !== post).map((p) => <ByPostTile key={p.slug} post={p} />)}</div>
        </div>
      </div>
      <ByEnd />
    </main>
  );
}
