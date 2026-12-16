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

/** Оплачиваемый вес: вверх до 0,5 кг, минимум 1 кг. */
function billableKg(kg: number): number {
  return Math.max(1, Math.ceil((Math.round(kg * 1000) / 1000) / 0.5) * 0.5);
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

export function computePriceCalc({ buyout, lines: all, rate, lastMileRub }: {
  buyout: boolean; lines: CalcLine[]; rate: number; lastMileRub: number;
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
    const billableWeight = billableKg(weightKg);
    const rateRub = retailRate(billableWeight);
    delivery = { billableWeight, rateRub, costRub: billableWeight * rateRub };
  }

  return {
    quote, weightKg, delivery,
    missingPrice: buyout ? lines.length - priced.length : 0,
    missingWeight: lines.filter((l) => !(l.weightKg > 0)).length,
    totalRub: Math.round((quote?.payNowRub ?? 0) + (delivery?.costRub ?? 0) + lastMileRub),
  };
}
