/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7: обычные ссылки, как на taopost.ru */
import { ByEnd, Json, byMeta } from '@/components/by/blocks';
import ByPostTile from '@/components/by/ByPostTile';
import { IBack } from '@/components/a7/icons';
import { BY_ORIGIN } from '@/lib/by';
import { BY_POSTS } from '@/lib/byBlog';

export const metadata = byMeta('/blog', 'Статьи о покупках в Китае для Беларуси | TaoPost',
  'Как искать товары на Таобао и 1688 на русском, сколько стоит и сколько идёт посылка из Китая в Минск. Инструкции TaoPost для Беларуси.');

export default function Page() {
  return (
    <main>
      <Json data={{
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Главная', item: BY_ORIGIN },
          { '@type': 'ListItem', position: 2, name: 'Статьи', item: `${BY_ORIGIN}/blog` },
        ],
      }} />
      <div className="wrap sub public journal byJournal">
        <div className="subnav"><a href="/" className="crumb"><IBack /> На главную</a></div>
        <h1 tabIndex={-1}>Покупки в Китае: статьи для Беларуси</h1>
        <p className="lead">Как найти товар, сколько стоит доставка до Минска и сколько её ждать.</p>
        <div className="jList byPosts">{BY_POSTS.map((p) => <ByPostTile key={p.slug} post={p} level={2} />)}</div>
      </div>
      <ByEnd />
    </main>
  );
}
