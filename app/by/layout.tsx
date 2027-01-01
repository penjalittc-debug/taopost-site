import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TelegramFloat from '@/components/TelegramFloat';
import { HomeFlowProvider } from '@/components/a7/home/HomeFlow';
import { BY_ORIGIN, IS_BY } from '@/lib/by';
import './by.css';

// Страницы taopost.by. В сборке taopost.ru раздела нет: /by отдаёт 404.
export const metadata: Metadata = {
  metadataBase: new URL(BY_ORIGIN),
};

export default function ByLayout({ children }: { children: React.ReactNode }) {
  if (!IS_BY) notFound();
  return (
    <HomeFlowProvider>
      <Header />
      {children}
      <Footer />
      <TelegramFloat />
    </HomeFlowProvider>
  );
}
