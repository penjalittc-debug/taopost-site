import { APP_STORE_ID } from "@/lib/appStore";
import type { Metadata } from "next";
import Script from "next/script";
import { preload } from "react-dom";
import "./fonts.css";
import "./globals.css";
import "./a7css/a7.css";
import "./a7css/a7-site.css";
import { WINTER_SCRIPT } from "@/components/winter/season";
import { A7SeasonProvider } from "@/components/a7/A7Season";
import A7Modal from "@/components/a7/A7Modal";
import MetrikaTracker from "@/components/MetrikaTracker";
import AppLinkSource from "@/components/AppLinkSource";
import RetailPrompts from "@/components/RetailPrompts";
import CookieNotice from "@/components/CookieNotice";
import { IS_BY } from "@/lib/by";
import { YM_ID } from "@/lib/metrika";

// Шрифт — локальные файлы (app/fonts.css, public/fonts), не next/font/google:
// сборка на сервере в Москве падала, когда Google Fonts был недоступен (20.11.2026).
// Кириллицу подгружаем заранее, чтобы текст не мигал.
const RUBIK_PRELOAD = ['/fonts/rubik-cyrillic-wght-normal.woff2', '/fonts/rubik-latin-wght-normal.woff2'];

export const metadata: Metadata = {
  title: "TaoPost — Доставка из Китая: Taobao, Poizon, 1688 — от 390 ₽/кг",
  description: "Помогаем покупать в Китае: оплатим заказ и привезём в Россию. Taobao, Poizon, Pinduoduo, 1688. Авто от 390 ₽/кг, авиа от 1 600 ₽/кг. Москва, СПб и вся РФ за 20–25 дней.",
  metadataBase: new URL("https://taopost.ru"),
  // Плашка Apple «Открыть / Загрузить» над сайтом в Safari на iPhone.
  itunes: { appId: APP_STORE_ID },
  alternates: {
    canonical: "https://taopost.ru",
  },
  icons: {
    icon: [
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: '/icon.png',
    shortcut: '/icon.png',
  },
  // У taopost.by будут свои подтверждения Вебмастера и Search Console.
  verification: IS_BY ? undefined : {
    yandex: "3645f89ced68555a",
    google: "VFHewv95jRMQ5VGbuT82s-ODtkXKbS8b2Nz9VZ3LIZI",
  },
  openGraph: {
    title: "TaoPost — Доставка из Китая в Россию | Taobao, Poizon, 1688",
    description: "Помогаем покупать в Китае: оплатим заказ и привезём в Россию. Одежда, обувь, электроника с Taobao, Poizon, Pinduoduo, 1688. Авто от 390 ₽/кг, авиа от 1 600 ₽/кг. Доставляем по всей России.",
    url: "https://taopost.ru",
    siteName: "TaoPost",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "https://taopost.ru/og-image.png",
        width: 1200,
        height: 630,
        alt: "TaoPost — Доставка из Китая в Россию",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TaoPost — Доставка из Китая в Россию",
    description: "Помогаем покупать в Китае: оплатим заказ и привезём в Россию. Taobao, Poizon, Pinduoduo, 1688. Авто от 390 ₽/кг, авиа от 1 600 ₽/кг.",
    images: ["https://taopost.ru/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  for (const href of RUBIK_PRELOAD) preload(href, { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: WINTER_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: `history.scrollRestoration = 'manual'; if (!location.hash) window.scrollTo(0, 0);` }} />
      </head>
      <body className="font-rubik a7">
        {/* Номер счётчика — lib/metrika.ts: у taopost.by он свой. */}
        {process.env.NEXT_PUBLIC_OPT_PREVIEW !== "1" && YM_ID > 0 && <><Script id="yandex-metrika" strategy="afterInteractive">{`
          (function(m,e,t,r,i,k,a){
            m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
          })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}', 'ym');
          ym(${YM_ID}, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
        `}</Script>
        <noscript>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://mc.yandex.ru/watch/${YM_ID}`} style={{position:'absolute', left:'-9999px'}} alt="" />
          </div>
        </noscript></>}
        <MetrikaTracker />
        {/* Пробрасывает канал, с которого человек пришёл на сайт, в ссылки на
            приложение — иначе в регистрациях все сливаются в «сайт». */}
        <AppLinkSource />
        {/* A7 Ready: снег и анимации зимы — A7SeasonProvider, общее окно макета — A7Modal. */}
        <A7SeasonProvider>
          {children}
          <A7Modal />
        </A7SeasonProvider>
        <RetailPrompts />
        <CookieNotice />
      </body>
    </html>
  );
}
