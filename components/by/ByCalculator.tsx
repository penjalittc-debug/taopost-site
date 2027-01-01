'use client';
import { useState } from 'react';
import { CALC_TYPES, CARGO_DAYS_MAX, CARGO_DAYS_MIN, MIN_BUYOUT_CNY, computePriceCalc, parseAmount } from '@/lib/priceCalc';
import { BY_BASE_RUB, BY_MIN_KG, BY_MIN_SUM_RUB, BY_REGISTER, MINSK_DAYS_TEXT, bynText, byRate } from '@/lib/by';
import { useFlow } from '../a7/home/HomeFlow';
import { INext, IUp } from '../a7/icons';

// Калькулятор до Минска: вёрстка калькулятора A7, расчёт — общий computePriceCalc со ставками lib/by.ts.
const cash = (v: number) => v.toLocaleString('ru-RU');
const money = (v: number) => `${cash(Math.round(v))} ₽`;
const PRESETS = CALC_TYPES.filter((t) => ['shoes', 'hoodie', 'jacket'].includes(t.id));
type Entry = { id: number; kg: string; qty: string; price: string };

export default function ByCalculator({ cnyRate, bynPer100 }: { cnyRate: number | null; bynPer100: number | null }) {
  const { flow, setFlow } = useFlow();
  const buyout = flow === 'help';
  const [entries, setEntries] = useState<Entry[]>([{ id: 1, kg: '', qty: '1', price: '' }]);
  const [rate, setRate] = useState(cnyRate ? String(cnyRate).replace('.', ',') : '');
  const patch = (id: number, p: Partial<Entry>) => setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...p } : e)));
  const add = () => setEntries((prev) => [...prev, { id: Math.max(...prev.map((e) => e.id)) + 1, kg: '', qty: '1', price: '' }]);

  const lines = entries.map((e) => ({ weightKg: parseAmount(e.kg), qty: Math.floor(parseAmount(e.qty)), priceCny: parseAmount(e.price) }));
  const rateNum = parseAmount(rate);
  const ready = lines.every((l) => l.weightKg > 0 && l.qty > 0);
  const priced = lines.every((l) => l.priceCny > 0 && l.qty > 0);
  const res = computePriceCalc({ buyout: buyout && priced && rateNum > 0, lines, rate: rateNum, lastMileRub: 0, rateFor: byRate, minKg: BY_MIN_KG });
  const d = ready ? res.delivery : null;
  const q = res.quote;
  const blocked = !!q?.belowMin;
  const full = !!d && !blocked && (!buyout || !!q);

  const title = blocked ? 'До выкупа не хватает' : full && buyout ? 'Товар, выкуп и доставка до Минска' : 'Доставка до Минска';
  const sum = blocked ? `${cash(q!.missingCny)} ¥` : full ? money(res.totalRub) : d ? money(d.costRub) : '—';
  const light = !!d && res.weightKg < BY_MIN_KG;
  const formula = !d ? 'Укажите вес с упаковкой.'
    : light ? `Вес — ${cash(res.weightKg)} кг. К оплате минимум ${BY_MIN_KG} кг.`
      : `Вес — ${cash(res.weightKg)} кг.${d.billableWeight !== res.weightKg ? ` К оплате — ${cash(d.billableWeight)} кг после округления.` : ''}`;
  const notes = [
    light ? `За те же ${money(BY_MIN_SUM_RUB)} можно добавить ещё ${cash(Math.round((BY_MIN_KG - res.weightKg) * 10) / 10)} кг покупок.` : '',
    buyout && !q ? 'Для полной суммы укажите цену каждого товара и курс юаня.' : '',
    !buyout ? 'Товар оплачиваете продавцу отдельно.' : '',
    `До Москвы — ${CARGO_DAYS_MIN}–${CARGO_DAYS_MAX} дней с отправки из Китая, затем ${MINSK_DAYS_TEXT} до Минска.`,
  ].filter(Boolean).join(' ');

  return (
    <section className="wrap block" id="calculator">
      <div className="cap"><h2>Сколько стоит до Минска</h2><a href="/tarify">Все тарифы <INext /></a></div>
      <div className="calc halves">
        <div id="quoteFields">
          <div className="switch" role="group" aria-label="Как покупаете">
            <button type="button" aria-pressed={!buyout} onClick={() => setFlow('self')}>Куплю сам</button>
            <button type="button" aria-pressed={buyout} onClick={() => setFlow('help')}>Нужен выкуп</button>
          </div>
          <h3>Авто до Минска</h3>
          <small>Считаем фактический вес с упаковкой. Минимум к оплате — {BY_MIN_KG} кг, это {money(BY_MIN_SUM_RUB)}.</small>
          <div id="minimum" hidden={!buyout} className={blocked ? 'warning' : undefined}>
            {q ? `Сумма ${cash(q.goodsCny)} ¥ · минимум ${MIN_BUYOUT_CNY} ¥` : `Выкуп от ${MIN_BUYOUT_CNY} ¥ с одной площадки`}
          </div>
          <div id="lines">
            {entries.map((e, i) => (
              <div className="qline" key={e.id}>
                <div className="rowhead" hidden={entries.length < 2}>
                  <b>Товар {i + 1}</b>
                  <button type="button" className="deleteItem" aria-label={`Удалить товар ${i + 1}`} onClick={() => setEntries((prev) => prev.filter((x) => x.id !== e.id))}>Удалить</button>
                </div>
                <div className="chips examples7" role="group" aria-label={`Примеры веса товара ${i + 1}`}>
                  {PRESETS.map((p) => (
                    <button key={p.id} type="button" aria-pressed={lines[i].weightKg === p.weightKg} onClick={() => patch(e.id, { kg: cash(Number(p.weightKg)) })}>
                      {p.label}<span className="kg7">{cash(Number(p.weightKg))}&nbsp;кг</span>
                    </button>
                  ))}
                </div>
                <label>Вес одной вещи, кг<input className="kg" id={i === 0 ? 'weight' : undefined} inputMode="decimal" maxLength={7} placeholder="Укажите вес"
                  aria-invalid={!!e.kg && !lines[i].weightKg} value={e.kg} onChange={(ev) => patch(e.id, { kg: ev.target.value })} /></label>
                <label>Шт.<input className="count" type="number" min={1} max={9999} step={1} aria-invalid={!lines[i].qty} value={e.qty} onChange={(ev) => patch(e.id, { qty: ev.target.value })} /></label>
                <label hidden={!buyout}>Цена за шт., ¥<input className="cny" inputMode="decimal" maxLength={11} placeholder="0,00"
                  aria-invalid={!!e.price && !lines[i].priceCny} value={e.price} onChange={(ev) => patch(e.id, { price: ev.target.value })} /></label>
              </div>
            ))}
          </div>
          <button type="button" className="textlink" id="addLine" onClick={add}>+ Добавить товар</button>
          <div hidden={!buyout} className="fx">
            <label htmlFor="rate">Курс за 1 ¥, ₽</label>
            <input id="rate" inputMode="decimal" maxLength={8} placeholder="Введите курс" value={rate} onChange={(ev) => setRate(ev.target.value)} />
            <small>{cnyRate ? 'Курс TaoPost на сегодня. В счёте может немного отличаться.' : 'Курс уточните в чате.'}</small>
          </div>
        </div>

        <div className={`estimate${!full && !blocked ? ' pending5' : ''}`} id="estimate7">
          <span className="object o-scale" aria-hidden="true" />
          <div id="sumTitle">{title}</div>
          <output htmlFor="weight" id="sum" aria-live="polite">{sum}</output>
          {!blocked && d && bynPer100 && <div className="byn">{bynText(full ? res.totalRub : d.costRub, bynPer100)} по курсу Нацбанка</div>}
          <div id="formula">{formula}</div>
          <div className="breakdown">
            <div hidden={!buyout}><span>Товары</span><b>{q ? money(q.goodsRub) : '—'}</b></div>
            <div hidden={!buyout}><span>{q ? `Выкуп · ${q.commissionIsMin ? 'минимум' : `${Math.round(q.commissionPct * 100)} %`}` : 'Выкуп'}</span><b>{q ? money(q.commissionRub) : '—'}</b></div>
            <div><span>{d ? `До Минска · ${cash(d.billableWeight)} кг × ${d.rateRub} ₽` : `До Минска · от ${BY_MIN_KG} кг × ${BY_BASE_RUB} ₽`}</span><b>{d ? money(d.costRub) : '—'}</b></div>
          </div>
          <p id="sumNote" role="status">{notes}</p>
          <a className="btn" href={BY_REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"by_calculator"}'>{buyout ? 'Оформить выкуп' : 'Получить адрес склада'} <IUp /></a>
          <small>Это предварительный расчёт. Точную сумму посчитаем после упаковки и взвешивания.</small>
        </div>
      </div>
    </section>
  );
}
