'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете */
import { useMemo, useState } from 'react';
import Image from 'next/image';
import { IBack, INext } from '../icons';
import { JOURNAL7, JOURNAL7_TOPICS, topicsOf } from './journal7';

// Экран «Блог TaoPost» A7 Ready (#blog): порядок, темы, поиск, главная статья и «Показать ещё» — как в макете
// (updateJournal в source/service.js). Статьи, обложки и время чтения — настоящие, из lib/blog.ts сайта.
export type BlogCard = { slug: string; title: string; description: string; keywords: string; category: string; readTime: string; image?: string };
const FEATURED_IDX = 3;
const ORDER = [10, 1, 9, 22, 0, 5, 26, 4, 2, 11, 7, 23, 16, 25, 12, 17, 8, 24, 21, 6, 18, 19, 20, 13, 15, 14];
const clean = (q: string) => q.toLowerCase().replace(/ё/g, 'е').replace(/тао\s*бао/g, 'taobao').replace(/по[ий]з[оа]н/g, 'poizon').replace(/пинь?\s*дуо?\s*дуо?/g, 'pinduoduo').replace(/[^а-яa-z0-9\u3400-\u9fff]+/gi, ' ').trim();

function Art({ p, priority = false }: { p: BlogCard; priority?: boolean }) {
  const j = JOURNAL7[p.slug];
  return p.image && j?.cover
    ? <Image alt={p.title} src={p.image} width={1200} height={800} priority={priority} sizes="(max-width: 760px) 90vw, 560px" />
    : <span className={`object o-${j?.obj ?? 'book'}`} aria-hidden="true" />;
}
const Meta = ({ p }: { p: BlogCard }) => <div className="jMeta"><span>{JOURNAL7[p.slug]?.topic ?? p.category}</span><span>{p.readTime} чтения</span></div>;

export default function A7Blog({ posts }: { posts: BlogCard[] }) {
  const [topic, setTopic] = useState('Все');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(9);
  const byIdx = useMemo(() => new Map(posts.map((p) => [JOURNAL7[p.slug]?.idx ?? -1, p])), [posts]);
  const featured = byIdx.get(FEATURED_IDX) ?? posts[0];
  // Порядок макета; статьи сайта, которых нет в макете, — в конце.
  const ordered = useMemo(() => {
    const inOrder = [featured, ...(ORDER.map((i) => byIdx.get(i)).filter(Boolean) as BlogCard[])];
    return [...inOrder, ...posts.filter((p) => !inOrder.includes(p))];
  }, [posts, featured, byIdx]);
  const index = useMemo(() => new Map(posts.map((p) => [p.slug, clean([p.title, p.description, p.keywords, ...topicsOf(p.slug)].join(' '))])), [posts]);
  const home = !query.trim() && topic === 'Все';
  const words = clean(query).split(' ');
  const matches = ordered.filter((p) => (topic === 'Все' || topicsOf(p.slug).includes(topic)) && (!query.trim() || (words[0] !== '' && words.every((w) => index.get(p.slug)!.includes(w)))));
  const list = home ? matches.slice(1) : matches;
  const pos = new Map(list.map((p, i) => [p.slug, i]));
  // Видимые карточки идут первыми и по порядку — чередование фона обложек (nth-child) как в макете.
  const shown = list.slice(0, limit);
  const dom = [...shown, ...ordered.filter((p) => !shown.includes(p))];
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
        {JOURNAL7_TOPICS.map((t) => <button key={t} type="button" data-topic={t} aria-pressed={t === topic} onClick={() => { setTopic(t); setLimit(9); }}>{t}</button>)}
      </div>
      <div id="jFeature" hidden={!home}>
        <a href={`/blog/${featured.slug}`}>
          <div>
            <Meta p={featured} />
            <h2>Сколько стоит доставка из Китая</h2>
            <p>Почему одинаковая ставка за килограмм даёт разный итог в счёте? Разбираем вес, упаковку и сборы на примерах.</p>
            <span className="btn">Читать статью <INext /></span>
          </div>
          <div className="jFrontPic"><Art p={featured} priority /></div>
        </a>
      </div>
      <div className="jBar">
        <h2 id="jListTitle">{query.trim() ? 'Результаты поиска' : topic === 'Все' ? 'Все статьи' : topic}</h2>
        <span id="jCount" role="status">{home ? `Всего ${matches.length}` : `Найдено ${matches.length}`}</span>
      </div>
      {/* В разметке — все статьи (ссылки нужны поисковикам); вне фильтра и сверх «Показать ещё» — hidden. */}
      <div id="jList" className="jList">
        {dom.map((p) => (
          <a key={p.slug} className="jTile" href={`/blog/${p.slug}`} hidden={!pos.has(p.slug) || pos.get(p.slug)! >= limit}>
            <div className="jCover"><Art p={p} /></div>
            <Meta p={p} />
            <h3>{p.title}</h3>
          </a>
        ))}
      </div>
      <div className="jNo" id="jEmpty" hidden={list.length > 0}>
        <h2>Статей не нашлось</h2>
        <p>Попробуйте другой запрос или выберите все темы.</p>
        <button type="button" className="btn" id="resetPosts" onClick={() => { setQuery(''); setTopic('Все'); setLimit(9); }}>Сбросить поиск</button>
      </div>
      <button type="button" className="jMore" id="jMore" hidden={list.length <= limit} onClick={() => setLimit(limit + 9)}>Показать ещё {Math.min(9, Math.max(0, list.length - limit))}</button>
    </main>
  );
}
