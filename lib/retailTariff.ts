// ── Розничный тариф лесенкой — копия src/lib/tariff.ts приложения ─────────
// Решение владельца 10.11.2026: до 35 кг — 450 ₽/кг, от 35 кг — 420, от 60 кг —
// 390 (и дальше 390, в том числе свыше 100 кг; дешевле — карго по сетке опта, /kargo-dostavka). Ступень —
// по оплачиваемому весу всей отправки (шаг 0,5 кг, минимум 1 кг), весь вес по
// одной ставке. Менять — в ОБОИХ репо, иначе сайт назовёт не ту цену, что счёт.

export const RETAIL_TIERS = [
  { fromKg: 0, toKg: 35, rateRub: 450 },
  { fromKg: 35, toKg: 60, rateRub: 420 },
  { fromKg: 60, toKg: null, rateRub: 390 },
] as const;

export const RETAIL_BASE_RUB = 450;
export const RETAIL_MIN_RUB = 390;

export function retailRate(billableKg: number): number {
  for (let i = RETAIL_TIERS.length - 1; i >= 0; i--) {
    if (billableKg >= RETAIL_TIERS[i].fromKg) return RETAIL_TIERS[i].rateRub;
  }
  return RETAIL_BASE_RUB;
}

/** «до 35 кг — 450 ₽/кг, от 35 кг — 420 ₽/кг, от 60 кг — 390 ₽/кг» */
export const RETAIL_LADDER_TEXT = 'до 35 кг — 450 ₽/кг, от 35 кг — 420 ₽/кг, от 60 кг — 390 ₽/кг';

/** Авиа через курьеров (владелец 17.12.2026; с 12.11 было «от 2 500»): от 1 550 ₽/кг,
 *  8–10 дней. Точную ставку менеджер называет по фото товара (зависит от категории
 *  и бренда), вес по факту без минимума, вылет раз в неделю, по средам.
 *  Копия AIR_RATE_RUB / AIR_DAYS_* приложения. */
export const AIR_FROM_RUB = 1550;
export const AIR_DAYS_TEXT = '8–10 дней';

/** Авиа экспресс (владелец 17.12.2026): 3–5 дней, от 2 700 ₽/кг, вылеты по датам перевозчика.
 *  Копия AIR_EXPRESS_* приложения (src/lib/transport.ts). Новый график — дописать даты и здесь, и там. */
export const AIR_EXPRESS_FROM_RUB = 2700;
export const AIR_EXPRESS_DAYS_TEXT = '3–5 дней';
export const AIR_EXPRESS_DATES = [
  '2026-12-04', '2026-12-08', '2026-12-12', '2026-12-16', '2026-12-20', '2026-12-24', '2026-12-28',
];

const MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

/** «20, 24 и 28 декабря» — вылеты, на которые ещё можно успеть (до 23:00 МСК накануне); null — график кончился. */
export function expressDatesText(now: Date = new Date(), count = 3): string | null {
  const dates = AIR_EXPRESS_DATES
    .filter((iso) => now.getTime() < Date.parse(`${iso}T00:00:00+03:00`) - 3_600_000)
    .slice(0, count)
    .map((iso) => iso.split('-').map(Number));
  if (dates.length === 0) return null;
  const parts = dates.map(([, m, d], i) => (dates[i + 1]?.[1] === m ? String(d) : `${d} ${MONTHS[m - 1]}`));
  return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(', ')} и ${parts[parts.length - 1]}`;
}

// «Сборные от 50 кг — от 330 ₽/кг» с главной убрано 15.11.2026 (владелец: цифра путает).
// Сборный груз от 50 кг — по сетке карго в $ (lib/cargoTariffs.ts), считает менеджер.
