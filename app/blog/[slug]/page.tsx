import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StoryToc from '@/components/a7/inner/StoryToc';
import TocDetails from '@/components/a7/inner/TocDetails';
import { IBack, INext } from '@/components/a7/icons';
import { JOURNAL7 } from '@/components/a7/inner/journal7';
import { articles, getArticleBySlug } from '@/lib/blog';
import { CITIES } from '@/lib/cities';
import s from '../blog.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: `${article.title} | Блог TaoPost`,
    description: article.description,
    alternates: {
      canonical: `https://taopost.ru/blog/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://taopost.ru/blog/${article.slug}`,
      siteName: 'TaoPost',
      locale: 'ru_RU',
      type: 'article',
      images: [{ url: article.image ? `https://taopost.ru${article.image}` : 'https://taopost.ru/og-image.png', width: 1200, height: 630, alt: article.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [article.image ? `https://taopost.ru${article.image}` : 'https://taopost.ru/og-image.png'],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const popularCities = CITIES.filter((c) =>
    ['moskva', 'sankt-peterburg', 'ekaterinburg', 'novosibirsk', 'kazan', 'krasnodar', 'rostov-na-donu', 'nizhniy-novgorod'].includes(c.slug),
  );
  // «Читайте также»: сначала статьи той же темы (Poizon; Taobao и Pinduoduo), потом остальные.
  const topicOf = (slug: string) =>
    slug.includes('poizon') ? 'poizon' : /taobao|pinduoduo/.test(slug) ? 'taobao' : '';
  const topic = topicOf(article.slug);
  const rest = articles.filter((a) => a.slug !== article.slug);
  const otherArticles = (topic
    ? [...rest.filter((a) => topicOf(a.slug) === topic), ...rest.filter((a) => topicOf(a.slug) !== topic)]
    : rest
  ).slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image ? `https://taopost.ru${article.image}` : 'https://taopost.ru/og-image.png',
    author: {
      '@type': 'Organization',
      name: 'TaoPost',
      url: 'https://taopost.ru',
    },
    publisher: {
      '@type': 'Organization',
      name: 'TaoPost',
      url: 'https://taopost.ru',
      logo: {
        '@type': 'ImageObject',
        url: 'https://taopost.ru/logo.png',
      },
    },
    // Даты — в формате ISO (раньше сюда уходила строка «5 декабря 2026», которую поисковики не читают).
    // Переписанная статья сохраняет дату первой публикации, дата правки идёт отдельно.
    datePublished: article.publishedIso ?? article.isoDate,
    dateModified: article.isoDate,
    url: `https://taopost.ru/blog/${article.slug}`,
    mainEntityOfPage: `https://taopost.ru/blog/${article.slug}`,
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://taopost.ru' },
      { '@type': 'ListItem', position: 2, name: 'Блог', item: 'https://taopost.ru/blog' },
      { '@type': 'ListItem', position: 3, name: article.title, item: `https://taopost.ru/blog/${article.slug}` },
    ],
  };

  // Ссылка в приложение с меткой статьи: в разделе «Рост» видно, какая
  // статья даёт регистрации. Если человек пришёл на сайт с рекламной меткой,
  // AppLinkSource подставит её вместо blog — канал важнее страницы.
  const appHref = `https://app.taopost.ru/?src=blog&utm_campaign=${article.slug}&via=site`;

  // Блок «Закажем за вас» ставим перед вторым подзаголовком: замер 05.12.2026 —
  // читатель статьи смотрит 1,1–1,5 страницы и до блока внизу не доходит
  // (4 193 визита на статьи → 1,6 % переходов в приложение).
  // Подзаголовки получают якоря topic-N для оглавления A7 («В статье»); текст статьи не меняется.
  const toc: string[] = [];
  const content = article.content.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (_m, attrs: string | undefined, inner: string) => {
    toc.push(inner.replace(/<[^>]+>/g, '').trim());
    return `<h2${attrs ?? ''} id="topic-${toc.length - 1}">${inner}</h2>`;
  });
  // Тема, иллюстрация и действие статьи — как в макете A7 (showReader): обложка, если она есть у статьи
  // в макете, иначе значок; кнопка ведёт к подходящему разделу сайта.
  const j7 = JOURNAL7[article.slug];
  const topic7 = j7?.topic ?? article.category;
  const register = `https://app.taopost.ru/auth?mode=register&src=blog&utm_campaign=${article.slug}&via=site`;
  const cta: [string, string, boolean] =
    article.slug === 'chto-nelzya-vezti-iz-kitaya' ? ['/kontakty', 'Уточнить у поддержки', false]
    : ['chto-takoe-vykup-tovara', 'posrednik-taobao-kak-vybrat', 'poizon-cherez-posrednika-ili-samomu', 'krossovki-s-poizon-kak-zakazat'].includes(article.slug) ? ['/vykup-tovarov', 'Подготовить выкуп', false]
    : ['kak-zakazat-s-taobao-v-rossiyu', 'kak-zakazat-s-pinduoduo-v-rossiyu', 'kak-zaregistrirovatsya-na-taobao-iz-rossii', 'kak-zakazat-s-poizon-iz-rossii-2026'].includes(article.slug) ? [register, 'Получить адрес склада', true]
    : j7?.idx === 21 ? [appHref, 'Отследить посылку', true]
    : j7?.idx === 26 || j7?.idx === 0 ? ['/business', 'Доставка для бизнеса', false]
    : topic7 === 'Доставка' ? ['/#calculator', 'Рассчитать доставку', false]
    : j7?.idx === 8 ? ['/kontakty', 'Уточнить у поддержки', false]
    : topic7 === 'Poizon' ? ['/poizon', 'Подборка Poizon', false]
    : ['/kak-zakazat-iz-kitaya', 'Как сделать заказ', false];
  const ctaLink = (place: string) => (
    <a href={cta[0]} className="btn" {...(cta[2] ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      data-ym-goal="article_inline_app" data-ym-params={`{"slug":"${article.slug}","place":"${place}"}`}>{cta[1]}<INext /></a>
  );
  const art = (a: { slug: string; image?: string; title: string }, priority = false) => {
    const t = JOURNAL7[a.slug];
    return a.image && t?.cover
      ? <Image src={a.image} alt={a.title} width={1600} height={900} priority={priority} sizes="(max-width: 900px) 90vw, 520px" />
      : <span className={`object o-${t?.obj ?? 'book'}`} aria-hidden="true" />;
  };


  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <div className="innerpage">
      <Header />
      <main className="wrap sub public journal" id="screen-article">
        <div className="subnav">
          <Link href="/blog" className="crumb"><IBack /> Все статьи</Link>
          <div><Link href="/blog" aria-current="page">Блог</Link><a href="https://app.taopost.ru/?src=site" target="_blank" rel="noopener noreferrer">Отследить</a><Link href="/kontakty">Контакты</Link><Link href="/faq">Помощь</Link></div>
        </div>
        <div id="reader">
          <div className="jIntro">
            <div>
              <div className="jMeta"><span>{topic7}</span><span>{article.readTime} чтения</span></div>
              <h1 tabIndex={-1}>{article.title}</h1>
              <time dateTime={article.isoDate}>{article.date}</time>
            </div>
            <div className="jStoryPic">{art(article)}</div>
          </div>
          <div className="jReading">
            <aside>
              <TocDetails><summary>В статье</summary><StoryToc items={toc} /></TocDetails>
              {ctaLink('toc')}
            </aside>
            <article id="storyBody">
              <div dangerouslySetInnerHTML={{ __html: content }} />
              <div className="jEnd"><Link href="/blog" className="textlink"><IBack /> Все статьи</Link>{ctaLink('end')}</div>
            </article>
          </div>
          {otherArticles.length > 0 && (
            <>
              <div className="jBar"><h2>Читайте также</h2></div>
              <div className="jList">
                {otherArticles.map((a) => (
                  <Link key={a.slug} className="jTile" href={`/blog/${a.slug}`}>
                    <div className="jCover">{art(a)}</div>
                    <div className="jMeta"><span>{JOURNAL7[a.slug]?.topic ?? a.category}</span><span>{a.readTime} чтения</span></div>
                    <h3>{a.title}</h3>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      {/* Ссылки на города — действующее содержание страницы (в макете статьи блока нет). */}
      <div className="a7more">
        <section className={s.crossCities}>
          <div className={s.crossCitiesInner}>
            <h2 className={s.crossH2}>Доставка в популярные города</h2>
            <p className={s.crossLede}>Сроки и тарифы для вашего города</p>
            <div className={s.crossGrid}>
              {popularCities.map((c) => (
                <Link key={c.slug} href={`/kak-zakazat-iz-kitaya/${c.slug}`} data-ym-goal="city_card_click"
                  data-ym-params={`{"slug":"${c.slug}","place":"article_${article.slug}"}`} className={s.crossCard}>
                  <span>Доставка {c.nameIn}</span>
                  <span className={s.crossArrow}>→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
      </div>
    </>
  );
}
