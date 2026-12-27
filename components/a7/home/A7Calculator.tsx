'use client';
import { useEffect, useRef, useState } from 'react';
import { CALC_TYPES, CARGO_DAYS_MAX, CARGO_DAYS_MIN, CDEK_RANGE_NOTE, MIN_BUYOUT_CNY, computePriceCalc, mileQuery, parseAmount, rangeText, type MileRange } from '@/lib/priceCalc';
import { AIR_EXPRESS_FROM_RUB, AIR_EXPRESS_DAYS_TEXT, AIR_FROM_RUB, AIR_DAYS_TEXT, RETAIL_BASE_RUB, RETAIL_TIERS } from '@/lib/retailTariff';
import { ymReachGoal } from '@/lib/metrika';
import { ORDER_EVENT } from '@/lib/showcase';
import { INext, IUp } from '../icons';
import { useFlow, useOtherFlow } from './HomeFlow';

// Калькулятор A7 Ready (#calculator): вёрстка и тексты макета, расчёт — lib/priceCalc (как в приложении),
// курс и СДЭК — открытый API приложения. СДЭК считается сам после выбора города и показывается
// вилкой «от–до» (26.12.2026): размер коробки до упаковки неизвестен.
const API_BASE = process.env.NEXT_PUBLIC_CALC_API || 'https://app.taopost.ru/api/public/calc';
const REGISTER = 'https://app.taopost.ru/auth?mode=register&src=site';
const kgPattern = /^\d{1,5}([,.]\d{1,3})?$/, pricePattern = /^\d{1,7}([,.]\d{1,2})?$/, qtyPattern = /^\d{1,4}$/;
const read = (v: string, rule: RegExp) => (rule.test(v.trim()) ? parseAmount(v) : 0);
const cash = (v: number) => v.toLocaleString('ru-RU');
const money = (n: number) => `${cash(n)} ₽`;
const yuan = (n: number) => `${cash(n)} ¥`;
const grams = (n: number) => (n < 1 ? `${cash(Math.round(n * 1000))} г` : `${cash(n)} кг`);
const PRESETS = CALC_TYPES.filter((x) => ['shoes', 'tshirt', 'hoodie'].includes(x.id));

type Entry = { id: number; kg: string; qty: string; price: string; touched: boolean };
type City = { code: number; city: string; region?: string; fullName?: string };
type Rates = { pickup?: MileRange | null; courier?: MileRange | null };
const cityLabel = (c: City) => c.fullName || [c.city, c.region].filter(Boolean).join(', ');
/** Набрано ровно название: берём сами, если город один или это город-регион («Москва», а не деревня Москва). */
function exactCity(list: City[], text: string): City | null {
  const same = list.filter((c) => c.city.toLowerCase() === text.toLowerCase());
  return same.length === 1 ? same[0] : same.find((c) => !c.region) ?? null;
}

async function lookup<T>(path: string, controller: AbortController): Promise<T> {
  const timer = setTimeout(() => controller.abort(), 8500);
  try {
    const r = await fetch(`${API_BASE}/${path}`, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal });
    if (!r.ok) throw new Error('Нет данных');
    return (await r.json()) as T;
  } finally { clearTimeout(timer); }
}

type Destination = { code?: number; name: string; slug: string; pickupInMoscow: boolean };

export default function A7Calculator({ title = 'Стоимость доставки и выкупа', destination }: {
  title?: string;
  destination?: Destination;
}) {
  const { flow, setFlow } = useFlow();
  const hideSelf = useOtherFlow('self'), hideHelp = useOtherFlow('help');
  const buyout = flow === 'help';
  const [entries, setEntries] = useState<Entry[]>([{ id: 1, kg: '', qty: '1', price: '', touched: false }]);
  const [rate, setRate] = useState('');
  const [fxInfo, setFxInfo] = useState('Курс нужен, чтобы перевести стоимость покупки в рубли.');
  const [fxBusy, setFxBusy] = useState(false);
  const [receive, setReceive] = useState<'self' | 'pickup' | 'courier'>(destination?.pickupInMoscow ? 'self' : 'pickup');
  const [city, setCity] = useState(destination?.name ?? '');
  // На страницах с проверенным кодом не выбираем город по одному названию:
  // например, СДЭК возвращает несколько населённых пунктов с названием Казань.
  const [picked, setPicked] = useState<City | null>(() => destination?.code
    ? { code: destination.code, city: destination.name }
    : null);
  const [options, setOptions] = useState<City[]>([]);
  const [cityInfo, setCityInfo] = useState(destination && !picked ? 'Проверяем город…' : '');
  const [attempt, setAttempt] = useState(0);
  // Ответ хранится вместе с запросом: в сумму идёт только цена для текущих города и веса.
  const [answer, setAnswer] = useState<{ key: string; rates: Rates | null } | null>(null);
  const [mass, setMass] = useState(10);
  const fxReq = useRef<AbortController | null>(null);
  const kgRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const estimateRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLInputElement>(null), receiveRef = useRef<HTMLSelectElement>(null);
  const fxRef = useRef<HTMLButtonElement>(null);

  // Курс подставляем сразу, как прежний калькулятор сайта. Кнопка «Получить курс» запрашивает его заново.
  async function getRate(auto = false) {
    fxReq.current?.abort();
    const req = (fxReq.current = new AbortController());
    setFxBusy(true); if (!auto) setFxInfo('Запрашиваем курс TaoPost…');
    try {
      const d = await lookup<{ cny?: number }>('rate', req);
      if (req !== fxReq.current) return;
      if (!Number.isFinite(Number(d.cny)) || Number(d.cny) <= 0) throw new Error();
      setRate(String(Math.round(Number(d.cny) * 10000) / 10000).replace('.', ','));
      setFxInfo('Курс получен из калькулятора TaoPost.');
    } catch {
      if (req === fxReq.current) setFxInfo('Не удалось получить курс. Повторите запрос, введите курс вручную или откройте калькулятор на сайте.');
    } finally { if (req === fxReq.current) { fxReq.current = null; setFxBusy(false); } }
  }
  useEffect(() => { void getRate(true); }, []);
  useEffect(() => {
    // Ссылки «до вашего города» из первого экрана и «Узнать цену до моего города».
    const toCity = () => { setReceive('pickup'); setTimeout(() => cityRef.current?.focus({ preventScroll: true }), 50); };
    const example = () => { setFlow('help'); setEntries([{ id: 1, kg: '1,5', qty: '1', price: '500', touched: true }]); };
    window.addEventListener('a7:calc-city', toCity);
    window.addEventListener('a7:calc-example', example);
    return () => { window.removeEventListener('a7:calc-city', toCity); window.removeEventListener('a7:calc-example', example); };
  }, [setFlow]);

  // Город: подсказки по мере ввода, точное название выбирается само.
  useEffect(() => {
    const text = city.trim();
    if (picked || text.length < 2) return;
    const req = new AbortController();
    let stale = false;
    const timer = setTimeout(async () => {
      setCityInfo('Ищем город…');
      try {
        const { cities } = await lookup<{ cities: City[] }>(`cities?q=${encodeURIComponent(text)}`, req);
        if (stale) return;
        const found = (cities || []).filter((c) => c.city && Number(c.code) > 0);
        const exact = exactCity(found, text);
        if (exact) { setPicked(exact); setOptions([]); setCityInfo(''); return; }
        setOptions(found.slice(0, 6));
        setCityInfo(found.length ? 'Выберите город из списка.' : 'Город не найден. Проверьте название.');
      } catch {
        if (!stale) { setOptions([]); setCityInfo('Не удалось найти город. Проверьте связь и повторите.'); }
      }
    }, 400);
    return () => { stale = true; clearTimeout(timer); req.abort(); };
  }, [city, picked, attempt]);
  const pickCity = (c: City) => { setPicked(c); setCity(cityLabel(c)); setOptions([]); setCityInfo(''); };
  const patch = (id: number, p: Partial<Entry>) => setEntries((prev) => prev.map((e) => (e.id === id ? { ...e, ...p } : e)));
  const addEntry = () => {
    const id = Math.max(...entries.map((e) => e.id)) + 1;
    setEntries((prev) => [...prev, { id, kg: '', qty: '1', price: '', touched: false }]);
    setTimeout(() => kgRefs.current[id]?.focus(), 30);
  };

  // ── Расчёт: формулировки — calc() из макета, числа — computePriceCalc сайта ──
  const self = receive === 'self';
  const errors = new Set<string>();
  const lines = entries.map((e) => {
    const weightKg = read(e.kg, kgPattern), qty = read(e.qty, qtyPattern), priceCny = read(e.price, pricePattern);
    if ((e.kg || e.touched) && !weightKg) errors.add('Укажите вес больше нуля, например 0,1 кг.');
    if (!qty) errors.add('Укажите от 1 до 9 999 штук.');
    if (buyout && e.price && !priceCny) errors.add('Проверьте цену за штуку.');
    return { weightKg, qty, priceCny };
  });
  const rateNum = read(rate, /^\d{1,3}([,.]\d{1,4})?$/);
  if (buyout && rate && !rateNum) errors.add('Проверьте курс юаня.');
  const orderTotal = Math.round(lines.reduce((s, l) => s + l.qty * Math.round(l.priceCny * 100), 0)) / 100;
  const complete = lines.every((l) => l.qty && l.priceCny);
  const missing = Math.max(0, Math.round((MIN_BUYOUT_CNY - orderTotal) * 100) / 100);
  const valid = lines.every((l) => l.weightKg && l.qty);

  // ── СДЭК: спрашиваем сами, как только известны город и вес ──
  const weightG = valid ? lines.reduce((g, l) => g + Math.round(l.weightKg * 1000) * l.qty, 0) : 0;
  const goodsRub = buyout && complete ? orderTotal * rateNum : 0;
  const query = !self && picked && weightG >= 100 && weightG <= 100_000 ? mileQuery(picked.code, weightG, goodsRub) : null;
  const mileKey = query && `${query}#${attempt}`;
  useEffect(() => {
    if (!mileKey || !query) return;
    const req = new AbortController();
    let stale = false;
    const timer = setTimeout(async () => {
      try {
        const rates = await lookup<Rates>(`rates?${query}`, req);
        if (!stale) setAnswer({ key: mileKey, rates });
      } catch { if (!stale) setAnswer({ key: mileKey, rates: null }); }
    }, 500);
    return () => { stale = true; clearTimeout(timer); req.abort(); };
  }, [mileKey, query]);
  const mileReady = !!mileKey && answer?.key === mileKey;
  const mileBusy = !!mileKey && !mileReady;
  const mileFailed = mileReady && !answer?.rates;
  const mile = mileReady && !self ? answer?.rates?.[receive] ?? null : null;
  const mileMax = mile ? mile.sumMax ?? null : 0;
  const mileText = mile ? rangeText(mile.sum, mileMax) : '';
  const mileInfo = !city.trim() ? 'Укажите город, и мы сами посчитаем доставку СДЭК.'
    : !picked ? cityInfo
    : !valid ? 'Укажите вес, и мы посчитаем доставку СДЭК.'
    : !query ? 'СДЭК считаем для посылок от 100 г до 100 кг.'
    : mileBusy ? 'Считаем СДЭК до вашего города…'
    : mileFailed ? 'СДЭК не ответил. Повторите расчёт.'
    : !mile ? 'Нет тарифа для этого способа. Выберите другой способ получения.'
    : `${CDEK_RANGE_NOTE} Оплата при получении.`;
  const hasMile = self || !!mile;
  const blocked = buyout && complete && missing > 0;
  const result = computePriceCalc({ buyout: buyout && !blocked && complete && rateNum > 0, lines, rate: rateNum, lastMileRub: mile?.sum ?? 0, lastMileMaxRub: mileMax });
  const totalText = rangeText(result.totalRub, result.totalMaxRub);
  const d = valid ? result.delivery : null, q = result.quote;
  const full = !!d && (!buyout || !!q) && hasMile;

  let sumTitle = blocked ? 'До выкупа не хватает' : !d ? 'Расчёт доставки' : !self ? 'Итог с доставкой СДЭК' : buyout ? (q ? 'С выкупом до Москвы' : 'Итог с выкупом') : 'Доставка до Москвы';
  let formula = !d
    ? (lines.some((l) => !l.qty) ? 'Проверьте количество товаров.' : 'Для расчёта доставки укажите вес с упаковкой.')
    : result.weightKg <= 1 ? `Вес посылки — ${grams(result.weightKg)}.\nДо 1 кг включительно — ${RETAIL_BASE_RUB} ₽.`
      : `Вес посылки — ${grams(result.weightKg)}. ${d.billableWeight !== result.weightKg ? `К оплате — ${grams(d.billableWeight)} после округления.` : ''}`;
  const sum = full ? totalText : blocked ? yuan(missing) : '—';
  let partial: string | null = null;
  if (!full && !blocked && (d || q)) {
    sumTitle = !d ? 'Товар и выкуп без доставки' : q ? 'С выкупом до Москвы' : 'Доставка до Москвы';
    partial = money((d ? d.costRub : 0) + (q ? q.payNowRub : 0));
  }
  if (!full && !blocked && !d) formula = lines.some((l) => !l.qty) ? 'Проверьте количество товаров.' : 'Для расчёта доставки укажите вес с упаковкой.';
  const subtotal = !full && !blocked && (d || q)
    ? (buyout && !q ? 'Стоимость покупки и комиссия пока не учтены' : !hasMile ? `СДЭК${picked ? ` · ${picked.city}` : ''} оплачивается отдельно` : '')
    : '';
  // Считаем только готовую смету после ввода, один раз за сценарий на странице.
  const measured = useRef(new Set<string>());
  useEffect(() => {
    if (!destination || !full || measured.current.has(flow)) return;
    const timer = setTimeout(() => {
      measured.current.add(flow);
      ymReachGoal('city_calculation', { page: destination.slug, mode: flow, receive });
    }, 750);
    return () => clearTimeout(timer);
  }, [destination, flow, full, receive, totalText]);

  const notes: string[] = [];
  if (d && result.weightKg < 1) notes.push('Можно объединить покупки. Если общий вес с упаковкой останется в пределах 1 кг, цена до Москвы не изменится.');
  if (d && d.billableWeight >= 35) notes.push(`Ставка ${money(d.rateRub)}/кг применяется ко всему весу после округления.`);
  if (!buyout) notes.push('Товар оплачиваете продавцу отдельно.');
  if (buyout && !blocked && !q) notes.push(`Для итоговой суммы ${!complete ? `укажите цены товаров${!rateNum ? ' и курс юаня' : ''}` : 'уточните курс юаня'}.`);
  if (!self && hasMile) notes.push('СДЭК оплачивается при получении.');
  notes.push(`До Москвы — ${CARGO_DAYS_MIN}–${CARGO_DAYS_MAX} дней с отправки из Китая.`);

  if (destination && mile && mile.periodMin > 0 && mile.periodMax >= mile.periodMin) {
    const period = mile.periodMin === mile.periodMax ? mile.periodMin : `${mile.periodMin}–${mile.periodMax}`;
    notes.push(`СДЭК после передачи в Москве — ещё ${period} дн.`);
  }

  // Кнопка «Указать вес / цену / курс / город / тариф» (render6 в макете).
  const firstGap = entries.findIndex((e, i) => !lines[i].weightKg || !lines[i].qty);
  const needPrice = buyout && !complete, needRate = buyout && !rateNum;
  const retryCity = !picked && cityInfo.startsWith('Не удалось');
  const action = firstGap >= 0 ? (!lines[firstGap].weightKg ? 'Указать вес' : 'Указать количество')
    : needPrice ? 'Указать цену товара' : needRate ? 'Получить курс юаня' : retryCity ? 'Повторить поиск города' : !picked ? 'Указать город' : mileBusy ? 'Считаем СДЭК…' : mileFailed ? 'Повторить расчёт СДЭК' : 'Выбрать другой способ';
  function resolve() {
    if (firstGap >= 0) { const el = kgRefs.current[entries[firstGap].id]; el?.focus({ preventScroll: true }); el?.scrollIntoView({ block: 'center' }); return; }
    if (needPrice) { document.querySelector<HTMLInputElement>('#lines .cny')?.focus(); return; }
    if (needRate) { fxRef.current?.click(); return; }
    if (retryCity) { setAttempt((n) => n + 1); return; }
    if (!picked) { cityRef.current?.focus(); return; }
    if (mileFailed) { setAttempt((n) => n + 1); return; }
    if (!mileBusy) receiveRef.current?.focus();
  }

  const known = full || !!d || !!q;
  const knownText = full ? totalText : money((q ? q.payNowRub : 0) + (d ? d.costRub : 0));
  const scope = !d ? 'Выкуп без доставки' : full && !self ? (buyout ? 'С выкупом и СДЭК' : 'С доставкой СДЭК') : q ? 'С выкупом до Москвы' : 'Доставка до Москвы';
  const quickNote = !d ? 'Укажите вес для расчёта доставки' : buyout && !q ? 'Без стоимости покупки и выкупа' : !hasMile ? 'СДЭК пока не включён' : '';

  const ymParams = JSON.stringify({ place: 'calculator', page: destination?.slug, mode: buyout ? 'buyout' : 'self', weight: d?.billableWeight ?? null, city: picked?.city ?? null, total: full ? result.totalRub : null, totalMax: full ? result.totalMaxRub : null });

  // Пример экономии: две посылки до 1 кг против одной общей (initSaving6 в макете).
  const deliveryOf = (kg: number) => computePriceCalc({ buyout: false, lines: [{ qty: 1, weightKg: kg, priceCny: 0 }], rate: 0, lastMileRub: 0 }).delivery!;
  const apart = deliveryOf(1).costRub * 2;
  const massKg = mass / 10, one = deliveryOf(massKg);
  const round6 = (massKg <= 1 ? 'Минимальная оплата за 1 кг. ' : `Вес к оплате с шагом 0,5 кг — ${cash(one.billableWeight)} кг. `) + (one.costRub === apart ? 'Здесь стоимость одинакова.' : 'Без доставки по России.');
  const canUse = entries.length === 2 && !!d && result.weightKg >= 0.5 && result.weightKg <= 2 && lines.every((l) => l.weightKg * l.qty <= 1) && Math.abs(Math.round(result.weightKg * 10) - result.weightKg * 10) < 0.0001;

  const switchFlow = (f: 'self' | 'help', e: React.MouseEvent<HTMLButtonElement>) => {
    const top = e.currentTarget.getBoundingClientRect().top;
    const btn = e.currentTarget;
    setFlow(f);
    requestAnimationFrame(() => window.scrollBy({ top: btn.getBoundingClientRect().top - top, behavior: 'instant' as ScrollBehavior }));
  };

  return (
    <section className="wrap block" id="calculator">
      <div className="cap"><h2>{title}</h2><a href="/tarify">Все тарифы <INext /></a></div>
      <div className="calc halves">
        <div id="quoteFields">
          <div className="switch" role="group" aria-label="Как покупаете">
            <button type="button" aria-pressed={flow === 'self'} onClick={(e) => switchFlow('self', e)}>Куплю сам</button>
            <button type="button" aria-pressed={flow === 'help'} onClick={(e) => switchFlow('help', e)}>Нужен выкуп</button>
          </div>
          <h3>{destination && !self ? 'Авто до Москвы + СДЭК' : 'Авто до Москвы'}</h3>
          {!destination && <a href="#calculator" className="city7" onClick={(e) => { e.preventDefault(); setReceive('pickup'); setTimeout(() => cityRef.current?.focus(), 30); }}>Узнать цену до моего города →</a>}
          <small>Посылка до 1 кг стоит {RETAIL_BASE_RUB} ₽, даже если весит 100 г. Введите вес с упаковкой или выберите пример.</small>
          <div id="minimum" role="status" hidden={!buyout} className={blocked ? 'warning' : undefined}>
            {complete ? `Сумма ${yuan(orderTotal)} · минимум ${MIN_BUYOUT_CNY} ¥` : `Выкуп от ${MIN_BUYOUT_CNY} ¥ с одной площадки`}
          </div>
          <div id="lines">
            {entries.map((e, i) => (
              <div className="qline" key={e.id}>
                <div className="rowhead" hidden={entries.length < 2}>
                  <b>Товар {i + 1}</b>
                  <button type="button" className="deleteItem" hidden={entries.length < 2} aria-label={`Удалить товар ${i + 1}`}
                    onClick={() => { setEntries((prev) => prev.filter((x) => x.id !== e.id)); }}>Удалить</button>
                </div>
                <div className="chips examples7" role="group" aria-label={`Примеры веса товара № ${i + 1}`}>
                  {PRESETS.map((p) => (
                    <button key={p.id} type="button" aria-pressed={lines[i].weightKg === p.weightKg}
                      onClick={() => { patch(e.id, { kg: cash(Number(p.weightKg)), touched: true }); }}>
                      {p.label}<span className="kg7">{cash(Number(p.weightKg))}&nbsp;кг</span>
                    </button>
                  ))}
                </div>
                <label>Вес одной вещи, кг<input className="kg" id={i === 0 ? 'weight' : undefined} ref={(el) => { kgRefs.current[e.id] = el; }}
                  inputMode="decimal" maxLength={9} placeholder="Укажите вес" aria-describedby="hintWeight"
                  aria-invalid={(e.kg || e.touched) && !lines[i].weightKg ? true : false}
                  value={e.kg} onChange={(ev) => { patch(e.id, { kg: ev.target.value, touched: true }); }} /></label>
                <label>Шт.<input className="count" type="number" min={1} max={9999} step={1} aria-invalid={!lines[i].qty}
                  value={e.qty} onChange={(ev) => { patch(e.id, { qty: ev.target.value }); }} /></label>
                <label hidden={!buyout}>Цена за шт., ¥<input className="cny" inputMode="decimal" placeholder="0,00" maxLength={11}
                  aria-invalid={buyout && !!e.price && !lines[i].priceCny} value={e.price} onChange={(ev) => patch(e.id, { price: ev.target.value })} /></label>
              </div>
            ))}
          </div>
          <div id="hintWeight" className="error" role="status">{[...errors].join(' ')}</div>
          <button type="button" className="textlink" id="addLine" onClick={addEntry}>+ Добавить товар</button>
          <div hidden={!buyout} className="fx">
            <label htmlFor="rate">Курс за 1 ¥, ₽</label>
            <div className="lookup">
              <input id="rate" inputMode="decimal" maxLength={8} placeholder="Введите курс" value={rate}
                onChange={(ev) => { fxReq.current?.abort(); setFxBusy(false); setRate(ev.target.value); setFxInfo(ev.target.value ? 'Курс введён вручную.' : 'Курс нужен, чтобы перевести стоимость покупки в рубли.'); }} />
              <button type="button" id="fxButton" ref={fxRef} disabled={fxBusy} onClick={() => getRate()}>Получить курс</button>
            </div>
            <small id="fxInfo" role="status">{fxInfo}</small>
          </div>
          <div id="quick7" hidden={!known || blocked}>
            <div aria-live="polite"><span id="quickTitle7">{scope}</span><strong id="quickSum7">{!known ? '' : knownText.startsWith('от') ? knownText : `≈ ${knownText}`}</strong><small id="quickNote7" hidden={!quickNote}>{quickNote}</small></div>
            <button id="toTotal7" type="button" onClick={() => { estimateRef.current?.scrollIntoView({ block: 'start' }); estimateRef.current?.focus({ preventScroll: true }); }}>К расчёту ↓</button>
          </div>
          <label htmlFor="receive">Как получите посылку?</label>
          <select id="receive" ref={receiveRef} value={receive} onChange={(ev) => { setReceive(ev.target.value as typeof receive); }}>
            <option value="pickup">В пункте СДЭК</option>
            <option value="courier">Курьером СДЭК</option>
            <option value="self">Самовывоз в Москве</option>
          </select>
          <div id="mileFields" hidden={self}>
            <label htmlFor="city">Город</label>
            <input id="city" ref={cityRef} placeholder="Начните вводить город" autoComplete="off" maxLength={90} value={city} aria-describedby="mileInfo"
              onChange={(ev) => { setCity(ev.target.value); setPicked(null); setOptions([]); setCityInfo(''); }} />
            <div id="cityOptions" hidden={!options.length || !!picked}>
              {options.map((c) => <button key={c.code} type="button" onClick={() => pickCity(c)}>{cityLabel(c)}</button>)}
            </div>
            <small id="mileInfo" role="status">{mileInfo}</small>
            <button type="button" id="lookupMile" hidden={!mileFailed && !cityInfo.startsWith('Не удалось')} onClick={() => setAttempt((n) => n + 1)}>Повторить</button>
          </div>
        </div>

        <div className={`estimate${!full && !blocked ? ' pending5' : ''}`} id="estimate7" tabIndex={-1} ref={estimateRef}>
          <span className="object o-scale" aria-hidden="true" />
          <div id="sumTitle">{sumTitle}</div>
          <output htmlFor="weight" id="sum" className={full && result.totalMaxRub !== result.totalRub ? 'range' : undefined} aria-live="polite" hidden={partial !== null}>{sum}</output>
          <output id="partialAmount5" aria-live="polite" hidden={partial === null}>{partial}</output>
          <div id="formula">{formula}</div>
          <div className="breakdown">
            <div hidden={!buyout}><span>Товары</span><b id="goods">{q ? money(q.goodsRub) : complete ? yuan(orderTotal) : '—'}</b></div>
            <div hidden={!buyout}><span id="feeLabel">{q ? `Выкуп · ${q.commissionIsMin ? 'минимум' : `${Math.round(q.commissionPct * 100)}%`}` : 'Выкуп'}</span><b id="fee">{q ? money(q.commissionRub) : '—'}</b></div>
            <div><span id="cargoTitle">{d ? `До Москвы · ${cash(d.billableWeight)} кг × ${money(d.rateRub)}` : 'Китай → Москва'}</span><b id="cargo">{d ? money(d.costRub) : '—'}</b></div>
            <div><span id="endCity">{self ? 'Самовывоз в Москве' : `${receive === 'pickup' ? 'Пункт СДЭК' : 'Курьер СДЭК'}${picked ? ` · ${picked.city}` : ''}`}</span><b id="localSum">{self ? '0 ₽' : mile ? mileText : mileBusy ? 'Считаем…' : 'Уточнить'}</b></div>
          </div>
          <div id="timing6" hidden={!q}>
            {q && <div>Товар и выкуп после проверки заявки · {money(q.payNowRub)}</div>}
            {q && d && <div>Авто до Москвы · {money(d.costRub)}</div>}
            {q && 'Сумму уточним в счёте. Продавец может отдельно взять плату за доставку по Китаю.'}
          </div>
          <div id="subtotal" hidden={!subtotal}>{subtotal}</div>
          <button hidden={full || blocked} id="resolve5" type="button" className="btn" onClick={resolve}>{action}</button>
          <p id="sumNote" role="status">{notes.join(' ')}</p>
          <a className="btn" hidden={hideSelf} href={REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params={ymParams}>Получить адрес склада <IUp /></a>
          <div id="helpNext" hidden={hideHelp}>
            <a className="btn" href={REGISTER} id="quoteBuy" hidden={blocked} target="_blank" rel="noopener noreferrer" data-ym-goal="order_open" data-ym-params={ymParams}
              onClick={(ev) => { ev.preventDefault(); window.dispatchEvent(new CustomEvent(ORDER_EVENT)); }}>Перейти к выкупу <INext /></a>
            <div id="shortfall" hidden={!blocked}>
              <strong id="shortNote">Добавьте товар с той же площадки или оплатите покупку в магазине сами.</strong>
              <button type="button" className="btn" id="moreItems" onClick={addEntry}>Добавить товар <INext /></button>
              <button type="button" id="chooseSelf" onClick={() => setFlow('self')}>Куплю самостоятельно</button>
            </div>
          </div>
          <small hidden={hideSelf}>Скопируйте адрес склада и личный код из кабинета в адрес доставки на маркетплейсе.</small>
          <small hidden={hideHelp}>Список остаётся в этой вкладке. Заявку вы оформите в приложении TaoPost.</small>
          <details id="included7">
            <summary>Что входит в стоимость доставки?</summary>
            <p>В тариф авто входят коробка, наполнитель и работа склада. До 5 фото и объединение покупок — бесплатно.</p>
            <p>При желании добавьте гарантию сохранности. От 5% стоимости товара, минимум 200 ₽. Доставка СДЭК по России оплачивается отдельно.</p>
            <a href="/garantii">Условия гарантии →</a><a href="/vozvrat">Возврат и повреждения →</a>
          </details>
        </div>
      </div>

      <section id="savings6" aria-labelledby="savingHead6">
        <div className="savingIntro6">
          <div className="kicker6">Отдельный пример · Авто до Москвы</div>
          <h3 id="savingHead6">Две покупки в одной посылке</h3>
          <p>Если каждая посылка весит до 1 кг, отправить их отдельно стоит {RETAIL_BASE_RUB} ₽ + {RETAIL_BASE_RUB} ₽. На складе бесплатно объединим покупки. Сравните стоимость с учётом упаковки.</p>
          <button type="button" id="use7" className="jump7" hidden={!canUse}
            onClick={() => { setMass(Math.round(result.weightKg * 10)); document.getElementById('mass6')?.focus({ preventScroll: true }); }}>
            {canUse ? `Подставить свой вес · ${grams(result.weightKg)}` : ''}
          </button>
        </div>
        <div className="demo6">
          <label htmlFor="mass6">Общий вес с упаковкой <output id="kg6" htmlFor="mass6">{cash(massKg)} кг</output></label>
          <input id="mass6" type="range" min={5} max={20} step={1} value={mass} aria-valuetext={`${cash(massKg)} кг`}
            style={{ ['--pos' as string]: `${((massKg - 0.5) / 1.5) * 100}%` }} onChange={(ev) => setMass(Number(ev.target.value))} />
          <div className="axis6" aria-hidden="true"><span>0,5 кг</span><span>1 кг</span><span>1,5 кг</span><span>2 кг</span></div>
          <div className="totals6" aria-live="polite">
            <div>Отдельно<b id="apart6">{money(apart)}</b></div><div>Вместе<b id="one6">{money(one.costRub)}</b></div><div>Экономия<b id="diff6">{money(apart - one.costRub)}</b></div>
          </div>
          <small id="round6">{round6}</small>
        </div>
      </section>
      <div id="tariffs" className="cap tariffs"><h3>Способы доставки</h3><a href="/tarify">Условия <INext /></a></div>
      <div className="prices" id="cost">
        <div><b><span className="object o-truck" aria-hidden="true" />Авто</b><span>{CARGO_DAYS_MIN}–{CARGO_DAYS_MAX} дней</span><b>{RETAIL_BASE_RUB} ₽/кг <small>до {RETAIL_TIERS[1].fromKg} кг</small></b></div>
        <div><b><span className="object o-plane" aria-hidden="true" />Авиа {AIR_DAYS_TEXT}</b><span>без электроники</span><b>{cash(AIR_FROM_RUB)} ₽/кг</b></div>
        <div><b><span className="object o-jet" aria-hidden="true" />Авиа {AIR_EXPRESS_DAYS_TEXT}</b><span>одежда, обувь, текстиль</span><b>{cash(AIR_EXPRESS_FROM_RUB)} ₽/кг</b></div>
      </div>
      <p className="fine">Авто от {RETAIL_TIERS[1].fromKg} кг — {RETAIL_TIERS[1].rateRub} ₽/кг, от {RETAIL_TIERS[2].fromKg} кг — {RETAIL_TIERS[2].rateRub} ₽/кг. Оплачиваемый вес округляется вверх до 0,5 кг, минимум к оплате — 1 кг. Ставка авиа зависит от типа товара, минимум — 1 кг, выше — без округления. Косметика и электроника — индивидуально, электронику везём только тарифом «1–3 дня».</p>
    </section>
  );
}
