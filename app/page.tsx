import A7Header from '@/components/a7/A7Header';
import A7Footer from '@/components/a7/A7Footer';
import A7Hero from '@/components/a7/home/A7Hero';
import A7Calculator from '@/components/a7/home/A7Calculator';
import { HomeFlowProvider } from '@/components/a7/home/HomeFlow';
import { A7Markets, A7How, A7Glance, A7Warehouse, A7Promise, A7Account, A7Picks, A7Guides, A7Faq, A7Business, A7End } from '@/components/a7/home/A7Sections';
import LeadForm from '@/components/LeadForm';
import OrderDialog from '@/components/OrderDialog';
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
  "description": "Покупаем товары в Китае по ссылке клиента и доставляем в Россию. Выкуп и доставка с Taobao, Poizon, Pinduoduo, 1688, Goofish. Бренд работает с 2019 года; в 2025 году зарегистрировано официальное юр.лицо в КНР с бизнес-лицензией.",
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
  "description": "Выкуп и доставка товаров с Taobao, Poizon, Pinduoduo, 1688, Tmall, Goofish. Авто 20–25 дней, авиа 8–10 дней, экспресс 3–5 дней. Собственный склад в Гуанчжоу, гарантия сохранности, проверка качества.",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "RUB",
    "lowPrice": "390",
    "highPrice": "1550",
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
        "deliveryLeadTime": { "@type": "QuantitativeValue", "minValue": 20, "maxValue": 25, "unitCode": "DAY" }
      },
      {
        "@type": "Offer",
        "name": "Авиадоставка из Китая",
        "price": "1550",
        "priceCurrency": "RUB",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "1550",
          "priceCurrency": "RUB",
          "unitCode": "KGM",
          "referenceQuantity": { "@type": "QuantitativeValue", "value": "1", "unitCode": "KGM" }
        },
        "deliveryLeadTime": { "@type": "QuantitativeValue", "minValue": 8, "maxValue": 10, "unitCode": "DAY" }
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
      <HomeFlowProvider>
        <A7Header />
        {/* Главная A7 Ready (#screen-home), тексты утверждены владельцем 19.12.2026.
            Порядок блоков — как в макете; форма заявки менеджеру встроена перед вопросами. */}
        <main id="screen-home">
          <A7Hero />
          <A7Markets />
          <A7How />
          <A7Glance />
          <A7Calculator />
          <A7Warehouse />
          <A7Promise />
          <A7Account />
          <A7Picks data={showcase} />
          <A7Guides />
          <div className="a7lead"><LeadForm /></div>
          <A7Faq />
          <A7Business />
          <A7End />
        </main>
        <A7Footer />
      </HomeFlowProvider>
      <OrderDialog />
    </>
  );
}
