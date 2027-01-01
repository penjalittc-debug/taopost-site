/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7: обычные ссылки, как на taopost.ru */
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CARGO_DAYS_MAX, CARGO_DAYS_MIN } from '@/lib/priceCalc';
import { BY_MIN_KG, BY_ORIGIN, BY_PAGES, BY_REGISTER, BY_TIERS, MINSK_DAYS_TEXT, MINSK_PICKUP_TEXT, MINSK_TRIPS_TEXT, RU_ORIGIN, byRate, bynText } from '@/lib/by';
import PageHero from '../PageHero';
import PageCta from '../PageCta';
import { INext, IUp } from '../a7/icons';

export const rub = (v: number) => `${v.toLocaleString('ru-RU')} ₽`;

/** Мета страницы: канонический адрес .by и пара на taopost.ru (hreflang). */
export function byMeta(path: string, title: string, description: string): Metadata {
  const page = BY_PAGES.find((p) => p.path === path);
  const url = `${BY_ORIGIN}${path === '/' ? '' : path}`;
  return {
    title, description,
    alternates: {
      canonical: url,
      languages: page?.ru ? { 'ru-BY': url, 'ru-RU': `${RU_ORIGIN}${page.ru === '/' ? '' : page.ru}` } : undefined,
    },
    openGraph: {
      title, description, url, siteName: 'TaoPost', locale: 'ru_BY', type: 'website',
      images: [{ url: `${BY_ORIGIN}/og-by.png`, width: 1200, height: 630, alt: 'TaoPost — доставка из Китая в Беларусь' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${BY_ORIGIN}/og-by.png`] },
  };
}

export function Json({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FaqJson({ items }: { items: [string, string][] }) {
  return <Json data={{
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  }} />;
}

const SHOPS: [string, string, string][] = [
  ['/taobao', 'Taobao', 'Розница: одежда, дом, хобби'],
  ['/pinduoduo', 'Pinduoduo', 'Недорогие товары на каждый день'],
  ['/1688', '1688', 'Опт и партии на продажу'],
  ['/poizon', 'Poizon', 'Кроссовки и брендовая одежда'],
];
/** Ссылки между страницами площадок. */
export function Shops({ current, title = 'Другие площадки' }: { current?: string; title?: string }) {
  return (
    <section className="wrap block">
      <h2>{title}</h2>
      <div className="byShops">
        {SHOPS.filter(([href]) => href !== current).map(([href, name, note]) => (
          <a key={href} href={href}><b>{name}</b><span>{note}</span><INext /></a>
        ))}
      </div>
    </section>
  );
}

/** Внутренняя страница: шапка A7, содержимое, последний призыв. */
export function ByPage({ path, crumb, title, lede, children, cta = true }: { path: string; crumb: string; title: string; lede: ReactNode; children: ReactNode; cta?: boolean }) {
  return (
    <main>
      <Json data={{
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Главная', item: BY_ORIGIN },
          { '@type': 'ListItem', position: 2, name: crumb, item: `${BY_ORIGIN}${path}` },
        ],
      }} />
      <PageHero currentCrumb={crumb} title={title} lede={lede} />
      {children}
      {cta && <ByEnd />}
    </main>
  );
}

export function ByEnd() {
  return (
    <PageCta title="Начните с адреса в Китае" lede="Зарегистрируйтесь по номеру +375 и укажите адрес нашего склада при покупке."
      actions={[{ label: 'Получить адрес склада', href: BY_REGISTER, external: true, ymGoal: 'cabinet_click', ymParams: '{"place":"by_end"}' }]} />
  );
}

export function TierTable({ bynPer100 }: { bynPer100: number | null }) {
  return (
    <div>
      <h2>Стоимость по весу</h2>
      {BY_TIERS.map((t, i) => (
        <div className="tier" key={t.fromKg}>
          <span>{i === 0 ? `От ${BY_MIN_KG} до ${t.toKg} кг` : t.toKg ? `От ${t.fromKg} до ${t.toKg} кг` : `От ${t.fromKg} кг`}</span>
          <b>{t.rateRub} ₽/кг{bynPer100 ? <small className="bynCell">{bynText(t.rateRub, bynPer100)}</small> : null}</b>
        </div>
      ))}
      <p>Ставка действует на весь вес посылки. Округляем вверх до 0,5 кг, минимум к оплате — {BY_MIN_KG} кг.</p>
    </div>
  );
}

/** Путь посылки до Минска. */
export function RouteRows() {
  const rows: [string, string, ReactNode][] = [
    ['o-box', 'Склад в Китае', 'Принимаем покупки, делаем фото и собираем их в одну посылку.'],
    ['o-truck', `Китай → Москва, ${CARGO_DAYS_MIN}–${CARGO_DAYS_MAX} дней`, 'Срок считаем с отправки со склада. До Москвы за груз отвечает TaoPost.'],
    ['o-pallet', `Москва → Минск, ${MINSK_DAYS_TEXT}`, `Машина партнёра выезжает ${MINSK_TRIPS_TEXT}. На этом участке за груз отвечает партнёр.`],
    ['o-pin', 'Получение', `${MINSK_PICKUP_TEXT} В другой город Беларуси отправим из Минска, эта доставка оплачивается отдельно.`],
  ];
  return (
    <div className="infoRows">
      {rows.map(([o, t, d]) => <div key={t}><span aria-hidden="true" className={`object ${o}`} /><div><b>{t}</b><p>{d}</p></div></div>)}
    </div>
  );
}

/** Примеры посылок: вес с упаковкой приблизительный, цена — по ставкам lib/by.ts. */
export function Examples({ items, bynPer100, title }: { title: string; items: [string, number][]; bynPer100: number | null }) {
  return (
    <section className="wrap block">
      <div className="cap"><h2>{title}</h2><a href="/#calculator">Посчитать свою посылку <INext /></a></div>
      <div className="byExamples">
        {items.map(([name, kg]) => {
          const billable = Math.max(BY_MIN_KG, Math.ceil(kg / 0.5) * 0.5);
          const sum = billable * byRate(billable);
          return (
            <div className="byExample" key={name}>
              <b>{name}</b>
              <span>около {kg.toLocaleString('ru-RU')} кг{billable > kg ? ` · к оплате ${billable.toLocaleString('ru-RU')} кг` : ''}</span>
              <strong>{rub(sum)}</strong>
              {bynPer100 && <small>{bynText(sum, bynPer100)}</small>}
            </div>
          );
        })}
      </div>
      <small>Доставка Китай → Минск без стоимости товара. Вес примерный, точный узнаем после упаковки.</small>
    </section>
  );
}

export function ByFaq({ items, all }: { items: [string, string][]; all?: boolean }) {
  return (
    <section className="wrap halves block faq" id="faq">
      <div className="faqHead">
        <h2>{all ? 'Ответы' : 'Частые вопросы'}</h2>
        <p>Не нашли ответ? Напишите нам.</p>
        <a href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"by_faq"}'>Чат TaoPost <IUp /></a>
      </div>
      <div>
        {items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
        {!all && <a className="textlink" href="/voprosy">Больше ответов <INext /></a>}
      </div>
    </section>
  );
}
