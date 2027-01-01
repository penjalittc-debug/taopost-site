// Калькулятор «сколько я заплачу» — копия src/lib/priceCalc.ts приложения
// (плюс lib/buyoutCommission и lib/tariff оттуда же). Менять — в ОБОИХ репо,
// иначе сайт назовёт не ту цену, что счёт.

import { retailRate } from './retailTariff';

export const CALC_TYPES = [
  { id: 'shoes', label: 'Обувь', weightKg: 1.5 as number | null },
  { id: 'tshirt', label: 'Футболка', weightKg: 0.3 },
  { id: 'hoodie', label: 'Худи', weightKg: 0.7 },
  { id: 'jacket', label: 'Куртка', weightKg: 1.2 },
  { id: 'pants', label: 'Брюки', weightKg: 0.6 },
  { id: 'bag', label: 'Сумка', weightKg: 0.8 },
  { id: 'accessory', label: 'Аксессуар', weightKg: 0.3 },
  { id: 'other', label: 'Другое', weightKg: null },
] as const;
export type CalcTypeId = (typeof CALC_TYPES)[number]['id'];

export const MIN_BUYOUT_CNY = 300;
export const CARGO_DAYS_MIN = 20;
export const CARGO_DAYS_MAX = 25;

/** Комиссия за выкуп: ставка со всей суммы товаров, минимум — только на базовой ступени. */
const LADDER = [
  { fromRub: 0, pct: 0.1 },
  { fromRub: 15_000, pct: 0.07 },
  { fromRub: 35_000, pct: 0.05 },
];
const MIN_FEE_RUB = 500;
export const FEE_LADDER_TEXT = '10 %, мин. 500 ₽; от 15 000 ₽ — 7 %; от 35 000 ₽ — 5 %';

function feeFor(goodsRub: number) {
  let step = LADDER[0];
  for (const s of LADDER) if (goodsRub >= s.fromRub) step = s;
  const byPct = Math.round(goodsRub * step.pct);
  return { pct: step.pct, feeRub: Math.max(MIN_FEE_RUB, byPct), isMin: byPct < MIN_FEE_RUB };
}

/** Оплачиваемый вес: вверх до 0,5 кг, минимум 1 кг (у taopost.by — 5 кг). */
function billableKg(kg: number, minKg: number): number {
  return Math.max(minKg, Math.ceil((Math.round(kg * 1000) / 1000) / 0.5) * 0.5);
}

/** Коробка под вес — для тарифа СДЭК (копия STANDARD_BOXES, lib/cdekBox). */
const BOXES = [
  [1, 24, 17, 10], [2, 34, 24, 10], [3, 24, 24, 21], [5, 40, 24, 21],
  [10, 40, 35, 28], [20, 47, 40, 43], [30, 69, 39, 42],
];
export function boxFor(kg: number) {
  const [, length, width, height] = BOXES.find((b) => kg <= b[0]) ?? BOXES[BOXES.length - 1];
  return { length, width, height };
}

/** «1,5» и «1.5» → 1.5; мусор и минус → 0. */
export function parseAmount(s: string): number {
  const n = parseFloat(s.replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export type CalcLine = { priceCny: number; qty: number; weightKg: number };

/** Цена СДЭК «от–до»: считает приложение по нашим накладным (lib/cdekRange там). */
export type MileRange = { sum: number; sumMax: number | null; periodMin: number; periodMax: number };

/** «420–610 ₽», «от 420 ₽» без верхней границы, «420 ₽» — когда границы совпали. */
export function rangeText(min: number, max: number | null): string {
  const n = (v: number) => Math.round(v).toLocaleString('ru-RU');
  if (max === null) return `от ${n(min)}\u00a0₽`;
  return max > min ? `${n(min)}–${n(max)}\u00a0₽` : `${n(min)}\u00a0₽`;
}

export const CDEK_RANGE_NOTE = 'СДЭК считает по размеру коробки, поэтому цена «от–до». Точную сумму назовём после упаковки.';

/** Запрос вилки СДЭК. Стоимость товара — ступенью 1 000 ₽, чтобы не спрашивать на каждую цифру. */
export function mileQuery(cityCode: number, weightG: number, goodsRub: number): string {
  const q = new URLSearchParams({ range: '1', to: String(cityCode), weightG: String(weightG) });
  if (goodsRub > 0) q.set('declared', String(Math.ceil(goodsRub / 1000) * 1000));
  return q.toString();
}

export function computePriceCalc({ buyout, lines: all, rate, lastMileRub, lastMileMaxRub = lastMileRub, rateFor = retailRate, minKg = 1 }: {
  buyout: boolean; lines: CalcLine[]; rate: number; lastMileRub: number;
  /** Верхняя граница СДЭК; не задана — равна нижней, null — неизвестна. */
  lastMileMaxRub?: number | null;
  /** Ставка за кг по оплачиваемому весу; у taopost.by своя (lib/by.ts). */
  rateFor?: (billableKg: number) => number;
  minKg?: number;
}) {
  const lines = all.filter((l) => l.qty > 0);
  const priced = buyout ? lines.filter((l) => l.priceCny > 0) : [];

  let quote = null;
  if (priced.length > 0) {
    const goodsCny = Math.round(priced.reduce((s, l) => s + l.priceCny * l.qty, 0) * 100) / 100;
    const goodsRub = Math.round(goodsCny * rate);
    const { pct, feeRub, isMin } = feeFor(goodsRub);
    const next = LADDER.find((s) => s.fromRub > goodsRub);
    const cheaper = next && feeFor(next.fromRub).feeRub < feeRub;
    quote = {
      goodsCny, goodsRub,
      commissionRub: feeRub, commissionPct: pct, commissionIsMin: isMin,
      payNowRub: goodsRub + feeRub,
      belowMin: goodsCny < MIN_BUYOUT_CNY,
      missingCny: Math.max(0, Math.round((MIN_BUYOUT_CNY - goodsCny) * 100) / 100),
      next: next && cheaper ? { pct: next.pct, missingRub: next.fromRub - goodsRub } : null,
    };
  }

  const weightKg = Math.round(lines.reduce((s, l) => s + l.weightKg * l.qty, 0) * 1000) / 1000;
  let delivery = null;
  if (weightKg > 0) {
    const billableWeight = billableKg(weightKg, minKg);
    const rateRub = rateFor(billableWeight);
    delivery = { billableWeight, rateRub, costRub: billableWeight * rateRub };
  }

  const base = (quote?.payNowRub ?? 0) + (delivery?.costRub ?? 0);
  return {
    quote, weightKg, delivery,
    missingPrice: buyout ? lines.length - priced.length : 0,
    missingWeight: lines.filter((l) => !(l.weightKg > 0)).length,
    totalRub: Math.round(base + lastMileRub),
    /** Итог по верхней границе СДЭК; null — верхней границы нет, итог «от». */
    totalMaxRub: lastMileMaxRub === null ? null : Math.round(base + lastMileMaxRub),
  };
}
