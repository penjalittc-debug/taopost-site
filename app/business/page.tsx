import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import B2BForm from '@/components/B2BForm';
import CargoCalc from '@/components/CargoCalc';
import TariffTabs from '@/components/TariffTabs';
import { CARGO_MIN_KG, MIN_USD_PER_KG, USD_MARKUP_RUB } from '@/lib/cargoTariffs';
import { CheckCircle2, Factory, FileCheck2, ShieldCheck, Container, Users } from 'lucide-react';
import s from './business.module.css';

export const metadata: Metadata = {
  title: 'Товары из Китая оптом — закупка у производителя и доставка | TaoPost',
  description:
    'Товары из Китая оптом под ключ: поиск производителя на 1688, выкуп с комиссией 3–8 %, проверка партии, карго от 1,6 $/кг, документы для маркетплейсов. Карго — от 50 кг.',
  alternates: { canonical: 'https://taopost.ru/business' },
  openGraph: {
    title: 'Товары из Китая оптом — TaoPost',
    description: 'Поиск производителя, выкуп, проверка партии и карго-доставка от 1,6 $/кг. Карго — от 50 кг.',
    url: 'https://taopost.ru/business',
    siteName: 'TaoPost',
    locale: 'ru_RU',
    type: 'website',
  },
};

const MIN_RATE = MIN_USD_PER_KG.toLocaleString('ru-RU');

const SERVICE_LINKS = [
  { href: '/kargo-dostavka', title: 'Карго доставка', text: 'Упаковка и разгрузка, что возим, карго или с документами, частые вопросы.' },
  { href: '/sbornye-gruzy', title: 'Сборные грузы', text: 'Товары от разных поставщиков собираем на складе в одну отправку.' },
  { href: '/markirovka-chestnyj-znak', title: 'Маркировка «Честный знак»', text: 'Клеим ваши коды на товар в Китае, до отправки в Россию.' },
];

const POINTS = [
  {
    Icon: Factory,
    title: 'Поиск фабрики и переговоры',
    text: 'Подбираем поставщика на 1688 под ваши требования, договариваемся о цене, партии, упаковке и сроках. Все коммуникации на китайском — на стороне TaoPost.',
  },
  {
    Icon: ShieldCheck,
    title: 'Контроль качества и образцы',
    text: 'Запрашиваем образцы, фотографируем партию на складе перед отгрузкой, проверяем по чек-листу. По итогам — отчёт с фото и видео.',
  },
  {
    Icon: FileCheck2,
    title: 'Документы для импорта',
    text: 'Договор поставки, инвойс, упаковочный лист, сертификаты EAC / соответствия, маркировка для маркетплейсов РФ.',
  },
  {
    Icon: Container,
    title: 'Контейнерные перевозки',
    text: 'Сборные грузы (LCL) от 100 кг, полные контейнеры (FCL) 20/40 футов. Маршруты: Гуанчжоу/Иу → Москва, Шэньчжэнь → Уссурийск.',
  },
  {
    Icon: Users,
    title: 'Выделенный менеджер',
    text: 'За B2B-клиентом закрепляется отдельный менеджер: ведёт сделку от поиска фабрики до доставки на ваш склад в РФ.',
  },
  {
    Icon: CheckCircle2,
    title: 'Прозрачная смета',
    text: 'Заранее показываем структуру затрат: товар, логистика, гарантия сохранности, услуги. Без скрытых комиссий.',
  },
];

const STEPS = [
  { num: '01', title: 'Заявка', text: 'Заполните форму — мы свяжемся в течение рабочего дня и уточним детали.' },
  { num: '02', title: 'Подбор фабрики', text: 'Подбираем 2–3 поставщика, согласовываем образцы, цену и партию.' },
  { num: '03', title: 'Контроль и отгрузка', text: 'Принимаем партию на склад, проверяем, готовим к отправке.' },
  { num: '04', title: 'Доставка в РФ', text: 'Логистика, таможня, документы. Передаём груз на ваш склад.' },
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: 'https://taopost.ru' },
    { '@type': 'ListItem', position: 2, name: 'Для бизнеса', item: 'https://taopost.ru/business' },
  ],
};

export default function BusinessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />
      <main className={s.wrap}>
        <section className={s.hero}>
          <div className={s.heroInner}>
            <span className={s.eyebrow}>
              <span className={s.eyebrowDot} />
              TaoPost для бизнеса
            </span>
            <h1 className={s.title}>
              Товары из Китая оптом <span className={s.accent}>— закупка и доставка под ключ</span>
            </h1>
            <p className={s.lede}>
              Покупаем оптом напрямую у производителя: ищем фабрику на 1688, договариваемся о цене,
              выкупаем с комиссией 3–8 %, проверяем партию на нашем складе в Гуанчжоу и везём{' '}
              <Link href="#cargo" className={s.accent}>карго от 1,6 $/кг</Link>, груз — от 50 кг. Работаем с ИП, ООО и самозанятыми, помогаем выйти на Wildberries и Ozon.
            </p>
            <div className={s.heroBtns}>
              <a href="#opt-form" className={s.btnPrimary}>Оставить заявку</a>
              <a href="#cargo" className={s.btnGhost}>Рассчитать карго</a>
            </div>
          </div>
        </section>

        {/* Опт и карго собраны здесь (владелец 16.12.2026): с главной и из меню убраны. */}
        <section id="cargo" className={`${s.section} ${s.anchor}`}>
          <div className={s.container}>
            <h2 className={s.h2}>Карго оптом — от {MIN_RATE} $/кг</h2>
            <p className={s.sectionLede}>
              Для грузов от {CARGO_MIN_KG} кг. Ставка зависит от плотности: чем тяжелее груз при том же
              объёме, тем дешевле килограмм. До Москвы 15–20 дней, оплата в рублях по курсу
              ЦБ + {USD_MARKUP_RUB} ₽ за $.
            </p>
            <div className={s.calc}><CargoCalc /></div>
            <h3 className={s.h3}>Тарифы по видам груза</h3>
            <TariffTabs />
          </div>
        </section>

        <section className={`${s.section} ${s.sectionMuted}`}>
          <div className={s.container}>
            <h2 className={s.h2}>Подробнее об услугах</h2>
            <div className={s.grid}>
              {SERVICE_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className={`${s.card} ${s.cardLink}`}>
                  <h3 className={s.cardTitle}>{l.title} →</h3>
                  <p className={s.cardText}>{l.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={s.container}>
            <h2 className={s.h2}>Что входит в оптовую услугу</h2>
            <div className={s.grid}>
              {POINTS.map(({ Icon, title, text }) => (
                <div key={title} className={s.card}>
                  <div className={s.cardIcon}>
                    <Icon size={22} strokeWidth={2.3} />
                  </div>
                  <h3 className={s.cardTitle}>{title}</h3>
                  <p className={s.cardText}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`${s.section} ${s.sectionMuted}`}>
          <div className={s.container}>
            <h2 className={s.h2}>Как мы работаем</h2>
            <div className={s.steps}>
              {STEPS.map((step) => (
                <div key={step.num} className={s.step}>
                  <span className={s.stepNum}>{step.num}</span>
                  <div>
                    <h3 className={s.stepTitle}>{step.title}</h3>
                    <p className={s.stepText}>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="opt-form" className={`${s.section} ${s.anchor}`}>
          <div className={`${s.container} ${s.formWrap}`}>
            <B2BForm variant="opt" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
