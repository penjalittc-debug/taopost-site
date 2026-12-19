import A7Blog from '@/components/a7/inner/A7Blog';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageCta from '@/components/PageCta';
import { articles } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Блог TaoPost — Гайды и советы по доставке из Китая',
  description: 'Полезные статьи о доставке из Китая: размерные сетки, таможенные нормы, инструкции по Taobao и Pinduoduo, сравнения маркетплейсов.',
  alternates: {
    canonical: 'https://taopost.ru/blog',
  },
  openGraph: {
    title: 'Блог TaoPost — Гайды по доставке из Китая',
    description: 'Полезные статьи о доставке из Китая: размерные сетки, таможенные нормы, инструкции по Taobao и Pinduoduo.',
    url: 'https://taopost.ru/blog',
    siteName: 'TaoPost',
    locale: 'ru_RU',
    type: 'website',
    images: [{ url: 'https://taopost.ru/og-image.png', width: 1200, height: 630, alt: 'Блог TaoPost' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Блог TaoPost — Гайды по доставке из Китая',
    description: 'Полезные статьи о доставке из Китая: размерные сетки, таможенные нормы, инструкции по Taobao и Pinduoduo.',
    images: ['https://taopost.ru/og-image.png'],
  },
};

export default function BlogPage() {
  return (
    <>
      <div className="innerpage">
      <Header />
      <A7Blog posts={articles.map(({ slug, title, description, keywords, category, readTime, image }) => ({ slug, title, description, keywords, category, readTime, image }))} />
      <div className="a7more">
        <PageCta
          title="Готовы сделать заказ?"
          lede="Ответим на вопросы и поможем оформить доставку из Китая"
          actions={[{ label: 'Написать в Telegram', href: 'https://t.me/Taopostchat_official', external: true }]}
        />
      </div>
      <Footer />
      </div>
    </>
  );
}
