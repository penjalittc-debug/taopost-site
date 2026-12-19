'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете и прежней шапке сайта */
import { useMemo, useState } from 'react';
import Image from 'next/image';
import { IBack, INext } from '../icons';

// Экран «Блог TaoPost» A7 Ready (#blog) на настоящих статьях сайта (lib/blog.ts): обложки, темы,
// время чтения — из данных блога; демонстрационные статьи макета не используются.
export type BlogCard = { slug: string; title: string; description: string; category: string; readTime: string; image?: string };
const FEATURED = 'skolko-stoit-dostavka-iz-kitaya-za-kg';
const clean = (q: string) => q.toLowerCase().replace(/ё/g, 'е').replace(/тао\s*бао/g, 'taobao').replace(/по[ий]з[оа]н/g, 'poizon').trim();

export default function A7Blog({ posts }: { posts: BlogCard[] }) {
  const topics = useMemo(() => ['Все', ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const [topic, setTopic] = useState('Все');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(9);
  const featured = posts.find((p) => p.slug === FEATURED) ?? posts[0];
  const list = posts.filter((p) => (topic === 'Все' || p.category === topic) && (!query.trim() || clean(`${p.title} ${p.description} ${p.category}`).includes(clean(query))));
  // В разметке — все статьи (ссылки нужны поисковикам), сверх «Показать ещё» и вне фильтра — hidden.
  const order = new Map(list.map((p, i) => [p.slug, i]));
  return (
    <main className="wrap sub public journal" id="screen-blog">
      <div className="subnav">
        <a href="/" className="crumb"><IBack /> На главную</a>
        <div><a href="/blog" aria-current="page">Блог</a><a href="https://app.taopost.ru/?src=site" target="_blank" rel="noopener noreferrer">Отследить</a><a href="/kontakty">Контакты</a><a href="/faq">Помощь</a></div>
      </div>
      <div className="jTop">
        <h1 tabIndex={-1}>Блог TaoPost</h1>
        <label className="jFind">
          <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3a7 7 0 1 1 0 14 7 7 0 1 1 0-14M15 15l6 6" /></svg>
          <input type="search" id="postQuery" placeholder="Поиск по статьям" aria-label="Поиск по статьям" maxLength={120} value={query} onChange={(e) => { setQuery(e.target.value); setLimit(9); }} />
        </label>
      </div>
      <div className="jTopics" role="group" aria-label="Темы статей">
        {topics.map((t) => <button key={t} type="button" data-topic={t} aria-pressed={t === topic} onClick={() => { setTopic(t); setLimit(9); }}>{t}</button>)}
      </div>
      {featured && topic === 'Все' && !query && (
        <div id="jFeature">
          <a href={`/blog/${featured.slug}`}>
            <div>
              <div className="jMeta"><span>{featured.category}</span><span>{featured.readTime} чтения</span></div>
              <h2>{featured.title}</h2>
              <p>{featured.description}</p>
              <span className="btn">Читать статью <INext /></span>
            </div>
            <div className="jFrontPic">{featured.image ? <Image alt={featured.title} src={featured.image} width={1200} height={800} sizes="(max-width: 760px) 90vw, 560px" /> : <span className="object o-book" aria-hidden="true" />}</div>
          </a>
        </div>
      )}
      <div className="jBar"><h2 id="jListTitle">{topic === 'Все' ? 'Все статьи' : topic}</h2><span id="jCount" role="status">{query || topic !== 'Все' ? `Найдено ${list.length}` : `Всего ${posts.length}`}</span></div>
      <div id="jList" className="jList">
        {posts.map((p) => (
          <a key={p.slug} className="jTile" href={`/blog/${p.slug}`} hidden={!order.has(p.slug) || order.get(p.slug)! >= limit}>
            <div className="jCover">{p.image ? <Image alt={p.title} src={p.image} width={800} height={500} sizes="(max-width: 760px) 90vw, 400px" /> : <span className="object o-book" aria-hidden="true" />}</div>
            <div className="jMeta"><span>{p.category}</span><span>{p.readTime} чтения</span></div>
            <h3>{p.title}</h3>
          </a>
        ))}
      </div>
      <div className="jNo" id="jEmpty" hidden={list.length > 0}>
        <h2>Статей не нашлось</h2>
        <p>Попробуйте другой запрос или выберите все темы.</p>
        <button type="button" className="btn" id="resetPosts" onClick={() => { setQuery(''); setTopic('Все'); }}>Сбросить поиск</button>
      </div>
      {list.length > limit && <button type="button" className="jMore" id="jMore" onClick={() => setLimit(limit + 9)}>Показать ещё {Math.min(9, list.length - limit)}</button>}
    </main>
  );
}
