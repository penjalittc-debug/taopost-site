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

/** Авиа (владелец 23.12.2026; с 17.12 было «от 1 550»): 1 600 ₽/кг, 10 дней, только одежда,
 *  текстиль, обувь и парфюм, электронику нельзя. Дорогой бренд — цену называет менеджер.
 *  Минимум 1 кг, выше — вес по факту, вылет раз в неделю, по средам.
 *  Копия AIR_RATE_RUB / AIR_DAYS_* приложения. */
export const AIR_FROM_RUB = 1600;
export const AIR_DAYS_TEXT = '10 дней';

/** Авиа за 1–3 дня (владелец 26.12.2026; было «экспресс, 3–5 дней, от 2 600»): одежда, обувь, текстиль и
 *  кожаная сумка 3 000 ₽/кг; косметика, парфюм, электроника, бренды — менеджер; вылеты по датам перевозчика.
 *  Копия AIR_EXPRESS_* приложения (src/lib/transport.ts). Новый график — дописать даты и здесь, и там. */
export const AIR_EXPRESS_FROM_RUB = 3000;

/** Одной строкой: что по какой цене летит. Копия lib/airGoods.ts приложения. */
export const AIR_EXPRESS_RATES_TEXT = 'одежда, обувь, текстиль и кожаные сумки — 3 000 ₽/кг';
export const AIR_STANDARD_ONLY_TEXT = 'только одежда, текстиль, обувь и парфюм, электронику нельзя';
export const AIR_EXPRESS_DAYS_TEXT = '1–3 дня';
export const AIR_EXPRESS_DATES = [
  '2026-12-04', '2026-12-08', '2026-12-12', '2026-12-16', '2026-12-20', '2026-12-24', '2026-12-28',
  '2027-01-01', '2027-01-05', '2027-01-09', '2027-01-13', '2027-01-17', '2027-01-21', '2027-01-25', '2027-01-29',
];

const MONTHS = [
  'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
  'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря',
];

function airBookingClosesAt(iso: string): number {
  // Склад отдаёт груз перевозчику за 2 дня до вылета (в воскресенье — в субботу), заявка — до 23:00 МСК
  // накануне передачи. Копия bookingClosesAt приложения (src/lib/shippingSchedule.ts, 24.12.2026).
  const handover = Date.parse(`${iso}T00:00:00+03:00`) - 2 * 86_400_000;
  const sunday = new Date(`${iso}T12:00:00Z`).getUTCDay() === 2; // вторник − 2 дня
  return handover - (sunday ? 86_400_000 : 0) - 3_600_000;
}

/** «20, 24 и 28 декабря» — вылеты, на которые ещё можно оформить; null — график кончился. */
export function expressDatesText(now: Date = new Date(), count = 3): string | null {
  const dates = AIR_EXPRESS_DATES
    .filter((iso) => now.getTime() < airBookingClosesAt(iso))
    .slice(0, count)
    .map((iso) => iso.split('-').map(Number));
  if (dates.length === 0) return null;
  const parts = dates.map(([, m, d], i) => (dates[i + 1]?.[1] === m ? String(d) : `${d} ${MONTHS[m - 1]}`));
  return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(', ')} и ${parts[parts.length - 1]}`;
}

// «Сборные от 50 кг — от 330 ₽/кг» с главной убрано 15.11.2026 (владелец: цифра путает).
// Сборный груз от 50 кг — по сетке карго в $ (lib/cargoTariffs.ts), считает менеджер.
