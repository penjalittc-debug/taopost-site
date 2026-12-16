import Header from '@/components/Header';
import HeroV3 from '@/components/HeroV3';
import PriceComparison from '@/components/PriceComparison';
import PoizonShowcase from '@/components/PoizonShowcase';
import Marketplaces from '@/components/Marketplaces';
import HowItWorks from '@/components/HowItWorks';
import ParcelCalculator from '@/components/ParcelCalculator';
import LeadForm from '@/components/LeadForm';
import Reviews from '@/components/Reviews';
import FAQTeaser from '@/components/FAQTeaser';
import CTAV2 from '@/components/CTAV2';
import Footer from '@/components/Footer';
import FadeIn from '@/components/FadeIn';
import OptBand from '@/components/OptBand';
import { PRODUCTS } from '@/lib/products';
import { getShowcase } from '@/lib/showcase';

// Цены витрины обновляются без выкладки — раз в 10 минут.
export const revalidate = 600;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": "https://taopost.ru/#organization",
  "name": "TaoPost",
  "legalName": "Guangzhou Yashiming Import & Export Co., Ltd. (广州亚世名进出口有限公司)",
  "url": "https://taopost.ru",
  "logo": "https://taopost.ru/logo.png",
  "image": "https://taopost.ru/og-image.png",
  "description": "Карго доставка товаров из Китая в Россию. Выкуп и доставка с Taobao, Poizon, Pinduoduo, 1688, Goofish. Бренд работает с 2019 года; в 2025 году зарегистрировано официальное юр.лицо в КНР с бизнес-лицензией.",
  "telephone": "+7 977 696-77-78",
  "email": "support@taopost.ru",
  // Год основания бренда/начала операционной деятельности (см. Timeline на /o-kompanii).
  // Дата регистрации китайского юрлица (2025-04-09) вынесена в отдельное поле identifier ниже.
  "foundingDate": "2019",
  "taxID": "91440100MAEGJX2C1Y",
  "identifier": [
    { "@type": "PropertyValue", "name": "CN Unified Social Credit Code", "value": "91440100MAEGJX2C1Y" }
  ],
  "iso6523Code": "0199:91440100MAEGJX2C1Y",
  "contactPoint": [
    {
      "@type": "ContactPoint",
      "telephone": "+7 977 696-77-78",
      "contactType": "customer service",
      "areaServed": "RU",
      "availableLanguage": ["Russian", "Chinese"]
    },
    {
      "@type": "ContactPoint",
      "telephone": "+86 185 2070 7778",
      "contactType": "warehouse",
      "areaServed": "CN",
      "availableLanguage": ["Chinese", "Russian"]
    }
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "ул. Чжаньцянь, 90",
    "addressLocality": "Гуанчжоу",
    "addressRegion": "Ливань",
    "addressCountry": "CN"
  },
  "areaServed": [
    "Москва", "Санкт-Петербург", "Новосибирск", "Екатеринбург",
    "Казань", "Красноярск", "Нижний Новгород", "Челябинск",
    "Уфа", "Ростов-на-Дону", "Краснодар", "Воронеж"
  ],
  "serviceType": [
    "Доставка из Китая",
    "Карго доставка",
    "Выкуп товаров",
    "Доставка с Taobao",
    "Доставка с Poizon",
    "Доставка с Pinduoduo",
    "Доставка с 1688"
  ],
  "sameAs": [
    "https://t.me/Taopostchat_official"
  ]
  // Review/AggregateRating намеренно НЕ размечаем: текущие отзывы — демо/заглушки
  // (placeholder-фото, обобщённые имена). Self-serving разметку отзывов Google
  // считает поводом для ручных санкций. Вернуть, когда появятся реальные,
  // верифицируемые отзывы (тогда — с настоящими датами и подтверждаемым рейтингом).
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://taopost.ru/#service",
  "name": "Карго доставка из Китая в Россию",
  "serviceType": "Карго доставка и выкуп товаров",
  "provider": { "@id": "https://taopost.ru/#organization" },
  "areaServed": { "@type": "Country", "name": "Россия" },
  "url": "https://taopost.ru",
  "description": "Выкуп и доставка товаров с Taobao, Poizon, Pinduoduo, 1688, Tmall, Goofish. Авто 15-25 дней, авиа 3-5 дней. Собственный склад в Гуанчжоу, гарантия сохранности, проверка качества.",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "RUB",
    "lowPrice": "390",
    "highPrice": "2500",
    "offerCount": 2,
    "offers": [
      {
        "@type": "Offer",
        "name": "Автодоставка из Китая",
        "price": "450",
        "priceCurrency": "RUB",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "450",
          "priceCurrency": "RUB",
          "unitCode": "KGM",
          "referenceQuantity": { "@type": "QuantitativeValue", "value": "1", "unitCode": "KGM" }
        },
        "deliveryLeadTime": { "@type": "QuantitativeValue", "minValue": 15, "maxValue": 25, "unitCode": "DAY" }
      },
      {
        "@type": "Offer",
        "name": "Авиадоставка из Китая",
        "price": "2500",
        "priceCurrency": "RUB",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "2500",
          "priceCurrency": "RUB",
          "unitCode": "KGM",
          "referenceQuantity": { "@type": "QuantitativeValue", "value": "1", "unitCode": "KGM" }
        },
        "deliveryLeadTime": { "@type": "QuantitativeValue", "minValue": 3, "maxValue": 5, "unitCode": "DAY" }
      }
    ]
  }
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "TaoPost",
  "url": "https://taopost.ru",
  "inLanguage": "ru-RU",
  "publisher": {
    "@type": "Organization",
    "name": "TaoPost",
    "logo": "https://taopost.ru/logo.png"
  }
};

// Product/Offer JSON-LD по 3 репрезентативным позициям, по одной на каждый маркетплейс/категорию.
// Раньше рендерили все 6 — Google/Яндекс не улучшают ранжирование от «полного каталога»,
// а вес HTML главной рос. Оставляем самые узнаваемые бренды.
const PRODUCT_JSONLD_PICKS = ['Nike Air Force 1', 'Carhartt WIP Куртка', 'Samsung Galaxy Fit 3'];
const productsJsonLd = PRODUCTS.filter((p) => PRODUCT_JSONLD_PICKS.includes(p.name)).map((p) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "name": p.name,
  "category": p.category,
  "image": `https://taopost.ru${p.img}`,
  "brand": { "@type": "Brand", "name": p.name.split(' ')[0] },
  "offers": {
    "@type": "Offer",
    "url": "https://taopost.ru/#prices",
    "priceCurrency": "RUB",
    "price": p.priceCN,
    "availability": "https://schema.org/InStock",
    "seller": { "@id": "https://taopost.ru/#organization" },
    "itemCondition": "https://schema.org/NewCondition",
    "areaServed": "RU",
  },
}));

// Плавающая кнопка Telegram
function TelegramFloat() {
  return (
    <a
      href="https://t.me/Taopostchat_official"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Написать в Telegram-чат TaoPost"
      data-ym-goal="telegram_click"
      data-ym-params='{"place":"float"}'
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: '#0088cc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(0,136,204,0.50)',
        zIndex: 999,
        textDecoration: 'none',
      }}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    </a>
  );
}

export default async function Home() {
  const showcase = await getShowcase();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      {/* Разметка описывает карточки сравнения — только когда они на странице. */}
      {!showcase && productsJsonLd.map((p, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(p) }}
        />
      ))}
      <Header />
      <main>
        {/* Главная = 8 блоков (реш. владельца 21.08.2026): понять цену →
            написать в Telegram. Остальное — на своих страницах: тарифы и
            чек-лист на /tarify, B2B на /business, о компании и склад на
            /o-kompanii, города и блог — в футере. */}
        <HeroV3 />
        <FadeIn delay={50}>{showcase ? <PoizonShowcase data={showcase} /> : <PriceComparison />}</FadeIn>
        <FadeIn delay={50}><HowItWorks /></FadeIn>
        <FadeIn delay={50}><ParcelCalculator /></FadeIn>
        <FadeIn delay={50}><OptBand place="home" /></FadeIn>
        {/* Форма сразу после калькулятора: человек только что увидел цену —
            это пик готовности действовать. До 18.09.2026 на главной не было
            ни одной формы, все 11 кнопок вели в Telegram, и посетитель, не
            написавший в чат первым, терялся без следа. Разбор конкурента
            (org/08-growth/13-website-comparison.md) показал, что это главная
            дыра перед платным трафиком. */}
        <FadeIn delay={50}><LeadForm /></FadeIn>
        <FadeIn delay={50}><Marketplaces /></FadeIn>
        <FadeIn delay={50}><Reviews /></FadeIn>
        <FadeIn delay={50}><FAQTeaser /></FadeIn>
        <FadeIn delay={50}><CTAV2 /></FadeIn>
      </main>
      <Footer />
      <TelegramFloat />
    </>
  );
}
