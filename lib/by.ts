// Сайт для Беларуси — taopost.by (01.01.2027). Тот же код, отдельная сборка: NEXT_PUBLIC_SITE=by.
// В ней middleware показывает страницы из app/by, в обычной сборке taopost.ru этих страниц нет (404).

export const IS_BY = process.env.NEXT_PUBLIC_SITE === 'by';
export const BY_ORIGIN = 'https://taopost.by';
export const RU_ORIGIN = 'https://taopost.ru';

// src=taopost.by: приложение засчитает источник «сайт», но без скидки 10 % новым клиентам с taopost.ru
// (lib/welcomeDiscount приложения: скидку дают только src=site/blog и via=site). Её для Беларуси не решали.
// country=BY приложение читает с 01.01.2027: в анкете сразу выбрана Беларусь и код +375.
export const BY_SRC = 'taopost.by';
export const BY_APP = `https://app.taopost.ru/?src=${BY_SRC}`;
export const BY_REGISTER = `https://app.taopost.ru/auth?mode=register&country=BY&src=${BY_SRC}`;
export const TELEGRAM = 'https://t.me/Taopostchat_official';

/** Китай → Минск, всё включено до Минска (владелец 01.01.2027). Ступень — по оплачиваемому весу всей отправки. */
export const BY_TIERS = [
  { fromKg: 0, toKg: 35, rateRub: 590 },
  { fromKg: 35, toKg: 60, rateRub: 560 },
  { fromKg: 60, toKg: null, rateRub: 530 },
] as const;
export const BY_BASE_RUB = BY_TIERS[0].rateRub;
export const BY_MIN_RUB = BY_TIERS[2].rateRub;
export function byRate(billableKg: number): number {
  let rate: number = BY_BASE_RUB;
  for (const t of BY_TIERS) if (billableKg >= t.fromKg) rate = t.rateRub;
  return rate;
}
export const BY_LADDER_TEXT = `до 35 кг — ${BY_TIERS[0].rateRub} ₽/кг, от 35 кг — ${BY_TIERS[1].rateRub} ₽/кг, от 60 кг — ${BY_TIERS[2].rateRub} ₽/кг`;

/** Минимум к оплате — 5 кг за отправку, вес фактический, не объёмный (владелец 01.01.2027). */
export const BY_MIN_KG = 5;
export const BY_MIN_SUM_RUB = BY_MIN_KG * BY_BASE_RUB;
/** Москва → Минск: партнёр ездит 2 раза в неделю, 2 дня в пути (владелец 01.01.2027). */
export const MINSK_TRIPS_TEXT = '2 раза в неделю';
export const MINSK_DAYS_TEXT = '2 дня';
/** Адреса выдачи в Минске пока нет (владелец 01.01.2027). Появится — поменять здесь. */
export const MINSK_PICKUP_TEXT = 'Место получения в Минске сообщит менеджер.';

/** «590 ₽» → «≈ 21,6 BYN» по курсу Нацбанка; курса нет — ничего не показываем. */
export function bynText(rub: number, bynPer100: number | null): string {
  if (!bynPer100) return '';
  const v = (rub * bynPer100) / 100;
  return `≈ ${v.toLocaleString('ru-RU', { minimumFractionDigits: v < 100 ? 1 : 0, maximumFractionDigits: v < 100 ? 1 : 0 })} BYN`;
}

/** Страницы taopost.by: путь, пара на taopost.ru для hreflang. */
export const BY_PAGES: { path: string; ru?: string }[] = [
  { path: '/', ru: '/' },
  { path: '/tarify', ru: '/tarify' },
  { path: '/poizon', ru: '/poizon' },
  { path: '/taobao', ru: '/taobao' },
  { path: '/pinduoduo', ru: '/pinduoduo' },
  { path: '/1688', ru: '/1688' },
  { path: '/kak-zakazat', ru: '/kak-zakazat-iz-kitaya' },
  { path: '/voprosy', ru: '/faq' },
  { path: '/kontakty', ru: '/kontakty' },
  { path: '/dokumenty' },
  // Статьи (тексты — lib/byBlog.ts). Пары на taopost.ru нет: тексты свои, под Беларусь.
  { path: '/blog' },
  { path: '/blog/taobao-na-russkom' },
  { path: '/blog/1688-na-russkom' },
  { path: '/blog/skolko-stoit-posylka-iz-kitaya-v-minsk' },
  { path: '/blog/skolko-idet-posylka-iz-kitaya-v-minsk' },
];
