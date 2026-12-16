import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import PageCta from '@/components/PageCta';
import FAQ from '@/components/FAQ';
import FadeIn from '@/components/FadeIn';
import { FAQS } from '@/lib/faq';

export const metadata: Metadata = {
  title: 'Частые вопросы (FAQ) — TaoPost доставка из Китая',
  description:
    'Ответы на популярные вопросы о доставке из Китая в Россию: сроки, стоимость, оплата, таможня, гарантия сохранности, выкуп с Taobao, Poizon, 1688, Pinduoduo.',
  alternates: { canonical: 'https://taopost.ru/faq' },
  openGraph: {
    title: 'Частые вопросы о доставке из Китая — TaoPost',
    description:
      'Сроки, цены, таможня, гарантия сохранности, оплата и выкуп — всё, что нужно знать перед первым заказом.',
    url: 'https://taopost.ru/faq',
    siteName: 'TaoPost',
    locale: 'ru_RU',
    type: 'website',
    images: [{ url: 'https://taopost.ru/og-image.png', width: 1200, height: 630, alt: 'FAQ TaoPost' }],
  },
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://taopost.ru' },
    { '@type': 'ListItem', position: 2, name: 'Частые вопросы', item: 'https://taopost.ru/faq' },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main>
        <PageHero currentCrumb="Частые вопросы" title="Частые вопросы" lede="Про сроки, цены, таможню и возврат" image="tobi-curious" />

        <FadeIn>
          <FAQ />
        </FadeIn>

        <PageCta
          title="Не нашли ответ?"
          lede="Напишите менеджеру в Telegram, ответим за несколько минут"
          actions={[{ label: 'Написать в Telegram', href: 'https://t.me/Taopostchat_official', external: true, ymGoal: 'telegram_click', ymParams: '{"place":"faq_cta"}' }]}
        />
      </main>
      <Footer />
    </>
  );
}
