import Link from 'next/link';
import type { Metadata } from 'next';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CircleDot,
  MoveRight,
  Plus,
  UserRound,
  MapPin,
} from 'lucide-react';
import { cargoCities, cargoPath, optCabinet, type CargoCity } from '@/lib/cargoCities';
import { CARGO_MIN_KG, MIN_USD_PER_KG, buyerQuote } from '@/lib/cargoTariffs';
import Estimate from './Estimate';
import s from './opt.module.css';

export function meta(city?: CargoCity): Metadata {
  const title = city
    ? 'Карго из Китая ' + city.nameIn + ' от 50 кг — расчёт доставки | TaoPost Опт'
    : 'Карго из Китая в Россию от ' + CARGO_MIN_KG + ' кг — расчёт доставки | TaoPost Опт';
  const description = city
    ? 'Оптовая доставка из Китая ' +
      city.nameIn +
      '. ' +
      city.example +
      ' — пример расчёта. Выкуп с 1688, упаковка, разгрузка и стоимость за штуку.'
    : 'Посчитайте доставку оптовой партии из Гуанчжоу до Москвы и расходы на одну штуку. Выкуп с 1688, проверка и объединение заказов на складе в Китае.';
  const url = 'https://taopost.ru' + cargoPath(city);
  const images = ['/cargo-truck.webp'];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images,
      locale: 'ru_RU',
      type: 'website',
      siteName: 'TaoPost Опт',
    },
    twitter: { title, description, images, card: 'summary_large_image' },
  };
}
export function Landing({ city }: { city?: CargoCity }) {
  const url = 'https://taopost.ru' + cargoPath(city);
  const regional = city && city.slug !== 'moskva';
  const x = city?.sample;
  const quote =
    x &&
    buyerQuote({
      weightKg: x[0],
      volumeM3: x[1],
      places: x[2],
      mainPackagingId: x[4],
      tariffId: x[5],
      extraPackagingIds: [],
    });
  const fmt = (n: number) => n.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
  const questions = [
    ...(city
      ? [
          [city.question, city.answer],
          ...(quote && x
            ? [
                [
                  'Сколько стоит доставка партии ' + x[0] + ' кг ' + city.nameIn + '?',
                  'В примере «' +
                    city.example +
                    '» объём партии составляет ' +
                    fmt(x[1]) +
                    ' м³. За перевозку до Москвы выходит ' +
                    fmt(quote.deliveryUsd) +
                    ' $, за упаковку ' +
                    fmt(quote.packagingUsd) +
                    ' $, за разгрузку около ' +
                    fmt(quote.unloadingUsd) +
                    ' $. Всего примерно ' +
                    fmt(quote.totalUsd) +
                    ' $ за ' +
                    x[3] +
                    ' шт.' +
                    (regional
                      ? ' Для расчёта от Москвы укажите адрес или терминал получения.'
                      : ' Доставку с места выдачи по городу согласуем отдельно.'),
                ],
              ]
            : []),
        ]
      : []),
    [
      'С какого веса действует оптовый тариф?',
      'От ' +
        CARGO_MIN_KG +
        ' кг в одной отправке. Можно собрать заказы от нескольких продавцов на нашем складе в Гуанчжоу. Для небольших посылок у TaoPost есть отдельные тарифы.',
    ],
    [
      'Как рассчитывается цена за килограмм?',
      'Для сборного груза ставка зависит от общего веса. Для других категорий делим вес в килограммах на объём в кубометрах. Например, 300 кг в 1,5 м³ дают 200 кг/м³. Чем больше места занимает товар при том же весе, тем дороже может быть доставка. Для некоторых лёгких грузов считаем за кубометр.',
    ],
    [
      'Когда доступна ставка ' + MIN_USD_PER_KG.toLocaleString('ru-RU') + ' $/кг?',
      'Это нижняя граница спецтарифа для одного вида товара при плотности от 1 000 кг/м³. Упаковку и разгрузку считаем отдельно. Категорию и итоговую ставку менеджер подтвердит после проверки партии.',
    ],
    [
      'Что делать, если поставщик не сообщил габариты?',
      'Выберите «По ссылке» в калькуляторе. Укажите товар, количество и город. Если уже есть упаковочный лист, сообщите об этом менеджеру.',
    ],
    [
      'Сколько занимает доставка из Китая в Россию?',
      'Ориентир для автодоставки от нашего склада в Гуанчжоу до Москвы — 20–25 дней. Выкуп, перевозка по Китаю, подготовка партии и доставка из Москвы в другой город требуют дополнительного времени.',
    ],
    [
      'Можно заказать выкуп с 1688?',
      'Да. Комиссия за оптовый выкуп составляет 3–8 % в зависимости от суммы закупки. Пришлите ссылку, количество, цвета и размеры. Условия выкупа согласуем до оплаты.',
    ],
    [
      'Какие документы можно получить для продажи на маркетплейсе?',
      'Укажите в заявке, что нужны документы, и напишите, где планируете продавать товар. До выкупа согласуем, кто оформляет ввоз, какие документы можно получить и нужна ли маркировка. Эти услуги требуют отдельного расчёта.',
    ],
  ];
  const services = [
    [
      '/1688',
      'Выкуп с 1688',
      'Уточним цену и минимальную партию у продавца. Согласуем образец и выкупим товар.',
      'warehouse/photo-5.jpg',
    ],
    [
      '/sbornye-gruzy',
      'Сборка партии',
      'Примем товар от разных поставщиков на складе в Гуанчжоу. Проверим по вашему заданию и объединим в одну отправку.',
      'warehouse/photo-1.jpg',
    ],
    [
      '/markirovka-chestnyj-znak',
      'Подготовка к продаже',
      'Согласуем упаковку и нанесение ваших кодов «Честного знака» до отправки из Китая.',
      'warehouse/photo-4.jpg',
    ],
  ];
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Карго из Китая ' + (city?.nameIn ?? 'в Россию'),
      url,
      serviceType: 'Оптовая доставка грузов из Китая',
      provider: { '@type': 'Organization', name: 'TaoPost', url: 'https://taopost.ru' },
      areaServed: city
        ? { '@type': 'City', name: city.name }
        : { '@type': 'Country', name: 'Россия' },
      description: meta(city).description,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: questions.map(([name, text]) => ({
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        'Главная',
        'Для бизнеса',
        'Карго из Китая',
        ...(city ? [city.name] : []),
      ].map((name, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: [
          'https://taopost.ru',
          'https://taopost.ru/business',
          'https://taopost.ru/kargo-dostavka',
          url,
        ][i],
      })),
    },
  ];

  return (
    <div className={s.site} id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structured) }}
      />
      <header className={s.wrap}>
        <a href={city ? cargoPath() : '#top'} className={s.brand}>
          <Image src="/a7/brand-a4a7ad61d7f0.svg" alt="TaoPost" width={142} height={29} priority />
          <b>ОПТ</b>
        </a>
        <nav>
          <a href="#calc">Калькулятор</a>
          <a href="#cities">Города</a>
          <a href="#services">Услуги</a>
          <a href="#questions">Вопросы</a>
        </nav>
        <a
          className={s.tg}
          href={optCabinet}
          target="_blank"
          rel="noopener noreferrer"
          data-ym-goal="opt_cabinet_click"
        >
          <UserRound size={17} /> Кабинет
        </a>
      </header>
      <main>
        <div className={s.hero}>
          <div className={s.wrap}>
            <Image
              className={s.art}
              src="/cargo-truck.webp"
              width={1536}
              height={1024}
              priority
              unoptimized
              alt=""
            />
            <div className={s.intro}>
              <div className={s.route}>
                <CircleDot size={16} /> Гуанчжоу <MoveRight size={20} /> Москва{' '}
                {regional && (
                  <>
                    <MoveRight size={20} /> {city.name}
                  </>
                )}
              </div>
              <h1 className={city ? s.localTitle : undefined}>
                Карго из Китая
                <br />
                <span>{city ? city.nameIn : 'от ' + CARGO_MIN_KG + ' кг'}</span>
              </h1>
              <p>
                {city
                  ? city.lead
                  : 'Выкупим товар с 1688 или примем от вашей фабрики. Объединим заказы на складе в Гуанчжоу и привезём в Москву за 20–25 дней.'}
              </p>
              {city && (
                <div className={s.weight}>
                  От 50 кг ·{' '}
                  {regional
                    ? '20–25 дней до Москвы + перевозка по России'
                    : 'Выкуп с 1688 или от вашего поставщика'}
                </div>
              )}
              <div className={s.actions}>
                <a className={s.primary} href="#calc" data-ym-goal="opt_open_calc">
                  Рассчитать доставку <ArrowRight size={20} />
                </a>
                <a href="#opt-form" className={s.secondary} data-ym-goal="opt_open_request">
                  Оставить заявку <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className={s.wrap}>
          <Estimate key={city?.slug ?? 'base'} city={city} />
          <section className={s.place}>
            <div>
              <span className={s.kicker}>
                <MapPin size={17} /> {city ? city.name : 'Получение заказа'}
              </span>
              <h2>{city ? 'Доставка ' + city.nameIn : 'Из Гуанчжоу до вашего склада'}</h2>
              <p>
                {city
                  ? city.receipt
                  : 'Укажите город и способ получения. В Москве груз можно забрать самостоятельно. Для других городов согласуем передачу транспортной компании и отдельно рассчитаем российский участок.'}
              </p>
              <a className={s.secondary} href="#opt-form" data-ym-goal="opt_route_request">
                Получить смету <ArrowUpRight size={18} />
              </a>
            </div>
            <ol>
              {[
                ['Гуанчжоу', 'Сверим количество мест, вес и размеры после упаковки.'],
                [
                  'Москва · 20–25 дней',
                  'Срок автоперевозки от отправки со склада в Китае. Выкуп и сборка занимают дополнительное время.',
                ],
                [
                  regional ? city.name : 'Выдача груза',
                  regional
                    ? 'Уточним стоимость и срок от Москвы до терминала или адреса в вашем городе.'
                    : 'Согласуем дату самовывоза или передачу перевозчику.',
                ],
              ].map(([label, txt]) => (
                <li key={label}>
                  <b>{label}</b>
                  <p>{txt}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className={s.directions} id="cities">
            <h2>Карго из Китая по городам</h2>
            <div>
              {cargoCities.map((c) =>
                c.slug === city?.slug ? (
                  <span key={c.slug} aria-current="page">
                    {c.name}
                  </span>
                ) : (
                  <Link
                    key={c.slug}
                    href={cargoPath(c)}
                    data-ym-goal="opt_city_click"
                    data-ym-params={JSON.stringify({ city: c.slug })}
                  >
                    {c.name}
                    <ArrowUpRight size={17} />
                  </Link>
                )
              )}
            </div>
            <p>
              Другой город? <a href="#opt-form">Запросите расчёт до вашего адреса</a>.
            </p>
          </section>
          <section className={s.services} id="services">
            <h2>От закупки до отправки</h2>
            <div>
              {services.map(([href, name, text, src]) => (
                <a key={href} href={href}>
                  <Image src={'/' + src} alt="" width={395} height={220} unoptimized />
                  <h3>
                    {name} <ArrowUpRight size={24} />
                  </h3>
                  <p>{text}</p>
                </a>
              ))}
            </div>
          </section>
          <section className={s.office}>
            <div>
              <h2>Поставки в одном кабинете</h2>
              <p>
                Войдите с аккаунтом TaoPost и подайте заявку на подключение опта. После
                подтверждения менеджером вы сможете согласовывать сметы, отслеживать грузы и
                получать документы.
              </p>
            </div>
            <a href={optCabinet} className={s.primary} data-ym-goal="opt_cabinet_click">
              Войти в кабинет <ArrowUpRight size={19} />
            </a>
          </section>
          <section className={s.faq} id="questions">
            <div>
              <h2>Вопросы о карго</h2>
              <a className={s.secondary} href={city ? cargoPath() : '/business'}>
                {city ? 'Карго из Китая от 50 кг' : 'Все услуги для бизнеса'}{' '}
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div>
              {questions.map(([name, answer]) => (
                <details key={name}>
                  <summary>
                    {name}
                    <Plus size={22} />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer className={s.wrap}>
        <a href="https://t.me/Taopostchat_official" data-ym-goal="opt_telegram_click">
          Telegram <ArrowUpRight size={16} />
        </a>
        <Link href={city ? '/kak-zakazat-iz-kitaya/' + city.slug : '/'}>
          TaoPost для личных покупок <ArrowUpRight size={17} />
        </Link>
        <a href="/kontakty">Контакты</a>
        <a href="/privacy">Политика конфиденциальности</a>
        <a href="#top">Наверх ↑</a>
      </footer>
    </div>
  );
}
