'use client';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Loader2, MapPin, Plus, Send, User, X, Trash2 } from 'lucide-react';
import { RETAIL_LADDER_TEXT } from '@/lib/retailTariff';
import {
  CALC_TYPES, CARGO_DAYS_MAX, CARGO_DAYS_MIN, FEE_LADDER_TEXT, MIN_BUYOUT_CNY,
  boxFor, computePriceCalc, parseAmount, type CalcTypeId,
} from '@/lib/priceCalc';

// Калькулятор «сколько я заплачу» — тот же, что в приложении
// (src/components/PriceCalc.tsx, 16.12.2026). Раньше сайт считал только
// доставку по размеру коробки: цены товара и комиссии в итоге не было.
// Курс, города и СДЭК — с открытого API приложения (CORS для taopost.ru).

const API_BASE = process.env.NEXT_PUBLIC_CALC_API || 'https://app.taopost.ru/api/public/calc';

type City = { code: number; city: string; region: string; fullName: string };
type Tariff = { sum: number; periodMin: number; periodMax: number };
type Rates = { pickup: Tariff | null; courier: Tariff | null };
type Receive = 'pickup' | 'courier' | 'self';

type Line = { id: number; type: CalcTypeId; price: string; qty: string; weight: string };

const comma = (n: number) => String(n).replace('.', ',');
const rub = (n: number) => `${Math.round(n).toLocaleString('ru-RU')} ₽`;
const typeOf = (id: CalcTypeId) => CALC_TYPES.find((t) => t.id === id)!;
const weightOf = (id: CalcTypeId) => {
  const w = typeOf(id).weightKg;
  return w == null ? '' : comma(w);
};
const newLine = (id: number): Line => ({ id, type: 'shoes', price: '', qty: '1', weight: weightOf('shoes') });

export default function ParcelCalculator() {
  const [rate, setRate] = useState(0);
  const [rateFailed, setRateFailed] = useState(false);
  const [buyout, setBuyout] = useState(true);
  const [lines, setLines] = useState<Line[]>([newLine(1)]);
  const [city, setCity] = useState<City | null>(null);
  const [rates, setRates] = useState<Rates | null>(null);
  const [loading, setLoading] = useState(false);
  const [cdekError, setCdekError] = useState(false);
  const [receive, setReceive] = useState<Receive>('pickup');

  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE}/rate`)
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((d: { cny?: number }) => {
        if (!alive) return;
        if (d?.cny && d.cny > 0) setRate(d.cny); else setRateFailed(true);
      })
      .catch(() => { if (alive) setRateFailed(true); });
    return () => { alive = false; };
  }, []);

  const parsed = lines.map((l) => ({
    priceCny: parseAmount(l.price),
    qty: Math.floor(parseAmount(l.qty)),
    weightKg: parseAmount(l.weight),
  }));
  const weightG = Math.round(parsed.reduce((s, l) => s + l.weightKg * l.qty, 0) * 1000);

  useEffect(() => {
    setRates(null); setCdekError(false);
    if (!city || weightG < 100 || weightG > 100_000) { setLoading(false); return; }
    let cancelled = false;
    setLoading(true);
    const box = boxFor(weightG / 1000);
    const q = new URLSearchParams({
      to: String(city.code), weightG: String(weightG),
      l: String(box.length), w: String(box.width), h: String(box.height),
    });
    const timer = setTimeout(() => {
      fetch(`${API_BASE}/rates?${q}`)
        .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
        .then((d: Rates) => { if (!cancelled) setRates(d); })
        .catch(() => { if (!cancelled) setCdekError(true); })
        .finally(() => { if (!cancelled) setLoading(false); });
    }, 500);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [city, weightG]);

  // Выбранного способа в городе может не быть — тогда берём тот, что есть.
  const chosen: Receive = receive === 'self' && city?.code === 44 ? 'self'
    : receive !== 'self' && rates?.[receive] ? receive
      : rates?.pickup ? 'pickup' : rates?.courier ? 'courier' : 'pickup';
  const mile = chosen === 'self' ? null : rates?.[chosen] ?? null;
  const calc = computePriceCalc({ buyout, lines: rate > 0 ? parsed : parsed.map((l) => ({ ...l, priceCny: 0 })), rate, lastMileRub: mile?.sum ?? 0 });
  const { quote, delivery } = calc;
  const mileKnown = chosen === 'self' || !!mile;
  const ready = !!delivery && (!buyout || !!quote);

  const patch = (id: number, p: Partial<Line>) =>
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, ...p } : l)));

  function showExample() {
    setLines([{ ...newLine(1), price: '500' }]);
  }

  // Самовывоз — только москвичам: остальным не показываем путь груза (реш. 22.08.2026).
  const isMoscow = !!city && (city.code === 44 || city.city.trim().toLowerCase() === 'москва');
  const ymParams = JSON.stringify({
    place: 'calculator', mode: buyout ? 'buyout' : 'self',
    weight: delivery?.billableWeight ?? null, city: city?.city ?? null, total: ready ? calc.totalRub : null,
  });

  let step = 0;

  return (
    <section id="calculator" className="tp-section tp-section--muted">
      <div className="tp-mesh tp-mesh--coral tp-mesh--tl" />
      <div className="tp-section__head">
        <span className="tp-eyebrow tp-eyebrow--coral"><span className="tp-eyebrow__dot" />Калькулятор</span>
        <h2 className="tp-h2">Сколько это выйдет <span className="tp-gradient-text">до вашего города</span></h2>
        <p className="tp-lede">Товар, комиссия и доставка. Видно, что и когда вы платите</p>
      </div>
    <div className="prc">
      <div className="prc__col">
        <section className="prc__card">
          <h2 className="prc__h">Кто покупает товар?</h2>
          <div className="prc__who" role="radiogroup" aria-label="Кто покупает товар">
            <button type="button" role="radio" aria-checked={buyout} className={buyout ? 'on' : ''} onClick={() => setBuyout(true)}>
              <b>TaoPost</b><span>Выкупим за вас</span>
            </button>
            <button type="button" role="radio" aria-checked={!buyout} className={!buyout ? 'on' : ''} onClick={() => setBuyout(false)}>
              <b>Я сам</b><span>Только доставка</span>
            </button>
          </div>
        </section>

        <section className="prc__card">
          <h2 className="prc__h">Что везём?</h2>
          {lines.map((l, i) => (
            <div key={l.id} className="prc__line">
              {lines.length > 1 && (
                <div className="prc__lineHead">
                  <b>Товар {i + 1}</b>
                  <button type="button" aria-label={`Удалить товар ${i + 1}`} onClick={() => setLines((p) => p.filter((x) => x.id !== l.id))}>
                    <Trash2 size={16} strokeWidth={2.2} />
                  </button>
                </div>
              )}
              <div className="prc__types">
                {CALC_TYPES.map((t) => (
                  <button key={t.id} type="button" aria-pressed={l.type === t.id} className={l.type === t.id ? 'on' : ''}
                    onClick={() => patch(l.id, { type: t.id, weight: weightOf(t.id) })}>
                    {t.label}
                  </button>
                ))}
              </div>
              <div className={`prc__fields${buyout ? '' : ' prc__fields--two'}`}>
                {buyout && (
                  <Field label="Цена за 1 шт" suffix="¥" value={l.price} placeholder="500" onChange={(v) => patch(l.id, { price: v })} />
                )}
                <Field label="Количество" suffix="шт" value={l.qty} placeholder="1" onChange={(v) => patch(l.id, { qty: v.replace(/[.,]/g, '') })} />
                <Field label="Вес 1 шт" suffix="кг" value={l.weight} placeholder="1,5" onChange={(v) => patch(l.id, { weight: v })} />
              </div>
            </div>
          ))}
          <p className="prc__hint">Вес подставили примерный. Если знаете точный, впишите свой.</p>
          {lines.length < 10 && (
            <button type="button" className="prc__add" onClick={() => setLines((p) => [...p, newLine(Math.max(...p.map((x) => x.id)) + 1)])}>
              <Plus size={16} strokeWidth={2.5} /> Добавить ещё товар
            </button>
          )}
        </section>

        <section className="prc__card">
          <h2 className="prc__h">Куда доставить?</h2>
          <CityInput city={city} onSelect={setCity} />
          <div className="prc__ways" role="radiogroup" aria-label="Как получить посылку">
            {rates?.pickup && <Way on={chosen === 'pickup'} title="Пункт СДЭК" price={rub(rates.pickup.sum)} onClick={() => setReceive('pickup')} />}
            {rates?.courier && <Way on={chosen === 'courier'} title="Курьер СДЭК" price={rub(rates.courier.sum)} onClick={() => setReceive('courier')} />}
            {isMoscow && <Way on={chosen === 'self'} title="Заберу сам" price="0 ₽" onClick={() => setReceive(chosen === 'self' ? 'pickup' : 'self')} />}
          </div>
          {loading && <p className="prc__hint"><Loader2 size={13} className="prc__spin" /> Считаем СДЭК…</p>}
          {cdekError && <p className="prc__warn">Не удалось узнать цену СДЭК. Остальное посчитано верно, попробуйте выбрать город ещё раз.</p>}
        </section>
      </div>

      <div className="prc__col prc__col--result">
        <section className="prc__card" aria-live="polite">
          <h2 className="prc__h">Сколько вы заплатите</h2>

          {!ready && (
            <div className="prc__empty">
              {buyout && !quote && rateFailed ? 'Курс юаня сейчас не загрузился. Обновите страницу или спросите менеджера в Telegram.' : buyout && !quote ? 'Впишите цену товара в юанях, и мы посчитаем итог.' : 'Укажите вес товара, и мы посчитаем доставку.'}
              {buyout && !quote && rate > 0 && <button type="button" onClick={showExample}>Показать на примере обуви за 500 ¥</button>}
            </div>
          )}

          {quote && (
            <Pay n={++step} title="Товар и выкуп" when="До выкупа, по счёту" sum={rub(quote.payNowRub)}>
              <Row k={`Товар: ${comma(quote.goodsCny)} ¥ × ${rate.toFixed(2).replace('.', ',')} ₽`} v={rub(quote.goodsRub)} />
              <Row k={quote.commissionIsMin ? 'Комиссия за выкуп (минимум)' : `Комиссия за выкуп ${Math.round(quote.commissionPct * 100)}\u00a0%`} v={rub(quote.commissionRub)} />
              {quote.belowMin && (
                <p className="prc__warn">Выкупаем заказы от {MIN_BUYOUT_CNY} ¥. Добавьте товаров ещё на {comma(quote.missingCny)} ¥.</p>
              )}
              {!quote.belowMin && quote.next && (
                <p className="prc__tip">
                  Добавьте товаров на {rub(quote.next.missingRub)}, и комиссия станет {Math.round(quote.next.pct * 100)} % вместо {Math.round(quote.commissionPct * 100)} %.
                </p>
              )}
            </Pay>
          )}

          {delivery && (!buyout || quote) && (
            <Pay n={++step} title="Доставка из Китая" when="Через 7 дней после выезда груза" sum={rub(delivery.costRub)}>
              <Row k={`${comma(delivery.billableWeight)} кг × ${delivery.rateRub} ₽`} v={rub(delivery.costRub)} />
              <p className="prc__small">
                {delivery.billableWeight > calc.weightKg && `Вес ${comma(calc.weightKg)} кг округляется до ${comma(delivery.billableWeight)} кг. `}
                Обычная упаковка уже в цене.
              </p>
            </Pay>
          )}

          {ready && (
            <Pay n={++step} title={chosen === 'self' ? 'Самовывоз в Москве' : 'Доставка по России'} when={chosen === 'self' ? 'Бесплатно' : 'При получении, в СДЭК'}
              sum={chosen === 'self' ? '0 ₽' : mile ? rub(mile.sum) : loading ? '…' : '?'}>
              {!mileKnown && !loading && <p className="prc__small">{cdekError ? 'Цена СДЭК сейчас недоступна.' : 'Выберите город, чтобы узнать цену доставки по России.'}</p>}
              {mile && <p className="prc__small">{chosen === 'pickup' ? 'Пункт выдачи' : 'Курьер до двери'}, {city?.city}</p>}
            </Pay>
          )}

          {ready && (
            <div className="prc__total">
              <div>
                <b>{mileKnown ? 'Итого' : 'Итого без доставки по России'}</b>
                <span>
                  Примерно {CARGO_DAYS_MIN}–{CARGO_DAYS_MAX} дней от выезда из Китая до России
                  {mile ? `, потом СДЭК ${mile.periodMin}–${mile.periodMax} дн.` : ''}
                </span>
              </div>
              <strong>≈ {rub(calc.totalRub)}</strong>
            </div>
          )}
          {ready && calc.missingPrice > 0 && <p className="prc__warn">Не у всех товаров указана цена, итог будет больше.</p>}
          {ready && calc.missingWeight > 0 && <p className="prc__warn">Не у всех товаров указан вес, доставка выйдет дороже.</p>}
          {!buyout && ready && <p className="prc__small">Товар вы оплачиваете продавцу сами, комиссии TaoPost нет.</p>}

          <div className="prc__cta">
            <a href="https://app.taopost.ru/?src=site" target="_blank" rel="noopener noreferrer"
              className="tp-btn tp-btn--primary tp-btn--lg" data-ym-goal="cabinet_click" data-ym-params={ymParams}>
              <User size={18} strokeWidth={2.5} /> Оформить в личном кабинете
            </a>
            <a href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer"
              className="tp-btn tp-btn--ghost tp-btn--lg" data-ym-goal="telegram_click" data-ym-params={ymParams}>
              <Send size={18} strokeWidth={2.5} /> Не знаю цену или вес, помогите
            </a>
          </div>
        </section>

        <section className="prc__card prc__faq">
          <Faq q="Где посмотреть цену товара?">
            <ol>
              <li>Откройте товар на Taobao, Poizon, 1688 или Pinduoduo.</li>
              <li>Выберите свой размер и цвет: от них цена меняется.</li>
              <li>Возьмите число рядом со знаком ¥ и впишите его в поле «Цена».</li>
            </ol>
            <p>Не получается? Пришлите ссылку или фото менеджеру в Telegram, поможем бесплатно.</p>
          </Faq>
          <Faq q="Из чего складывается итог?">
            <p><b>Товар.</b> Цена в юанях по курсу TaoPost: курс ЦБ плюс 1,3 ₽.</p>
            <p><b>Комиссия за выкуп.</b> {FEE_LADDER_TEXT}. Если покупаете сами, комиссии нет.</p>
            <p><b>Доставка из Китая.</b> {RETAIL_LADDER_TEXT}. Вес округляем вверх до 0,5 кг, минимум 1 кг.</p>
            <p><b>Доставка по России.</b> Платите СДЭК при получении. В Москве можно забрать самому, это бесплатно.</p>
          </Faq>
          <Faq q="Почему счёт может отличаться?">
            <p>Точный вес узнаём на складе, когда взвесим коробку вместе с упаковкой. Курс берём на день счёта.</p>
            <p>В расчёт не входит доставка от продавца до нашего склада в Китае, если она платная, и дополнительные услуги. Вещь длиннее 99 см посчитает менеджер.</p>
          </Faq>
        </section>
      </div>

      <style jsx global>{`
        .prc {
          --ink: #111827; --text: #374151; --text-faint: #9CA3AF; --surface: #fff; --surface-sunken: #F4F6F5;
          --border: #E9ECEB; --border-strong: #D9DEDC; --coral-light: #FFF1EC; --coral-dark: #B23A1B;
          position: relative; max-width: 1080px; margin: 0 auto; text-align: left; color: var(--ink);
          display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 20px; align-items: start;
        }
        .prc__cta { display: flex; flex-direction: column; gap: 10px; margin-top: 16px; }
        .prc__cta .tp-btn { width: 100%; justify-content: center; }
        .prc__col { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
        .prc__card { padding: 22px; border-radius: 20px; background: var(--surface); border: 1px solid var(--border); }
        .prc__h { margin: 0 0 12px; font-size: 16px; font-weight: 800; line-height: 1.25; }
        .prc button { font-family: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
        .prc button:focus-visible { outline: 2px solid var(--green); outline-offset: 2px; }

        .prc__who { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .prc__who button {
          text-align: left; padding: 12px; border-radius: 12px;
          border: 1.5px solid var(--border-strong); background: var(--surface); color: var(--ink);
        }
        .prc__who b { display: block; font-size: 15px; font-weight: 800; }
        .prc__who span { display: block; margin-top: 2px; font-size: 12.5px; font-weight: 500; color: var(--text-muted); line-height: 1.3; }
        .prc__who .on, .prc__types .on, .prc__ways .on { border-color: var(--green); background: var(--green-light); }

        .prc__line + .prc__line { margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--border); }
        .prc__lineHead { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 14px; }
        .prc__lineHead button { width: 40px; height: 40px; margin: -8px; border: none; background: none; color: var(--text-muted); display: grid; place-items: center; }
        .prc__types { display: flex; flex-wrap: wrap; gap: 6px; }
        .prc__types button {
          padding: 9px 13px; border-radius: 10px; font-size: 13.5px; font-weight: 700;
          border: 1.5px solid var(--border-strong); background: var(--surface); color: var(--ink);
        }
        .prc__fields { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
        .prc__fields--two { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .prc__field span { display: block; margin-bottom: 4px; font-size: 12.5px; font-weight: 600; color: var(--text-muted); }
        .prc__field div { display: flex; align-items: center; gap: 4px; padding: 0 11px; height: 46px; border-radius: 12px; border: 1.5px solid var(--border-strong); background: var(--surface); }
        .prc__field div:focus-within { border-color: var(--green); }
        .prc__field input { flex: 1; width: 100%; min-width: 0; border: none; outline: none; background: none; padding: 0; font: inherit; font-size: 16px; font-weight: 700; color: var(--ink); }
        .prc__field input::placeholder { color: var(--text-faint); font-weight: 500; opacity: .7; }
        .prc__field i { font-style: normal; font-size: 13.5px; font-weight: 600; color: var(--text-muted); }
        .prc__hint { margin: 10px 0 0; font-size: 12.5px; line-height: 1.45; color: var(--text-muted); }
        .prc__spin { display: inline-block; vertical-align: -2px; animation: prcSpin .9s linear infinite; }
        @keyframes prcSpin { to { transform: rotate(360deg); } }
        .prc__add {
          width: 100%; margin-top: 12px; padding: 12px; border-radius: 12px; border: 1.5px dashed var(--border-strong);
          background: none; color: var(--green-dark); font-size: 14px; font-weight: 700;
          display: flex; align-items: center; justify-content: center; gap: 6px;
        }

        .prc__ways { display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 8px; margin-top: 10px; }
        .prc__ways button { text-align: left; padding: 10px 11px; border-radius: 12px; border: 1.5px solid var(--border-strong); background: var(--surface); color: var(--ink); }
        .prc__ways span { display: block; font-size: 12.5px; font-weight: 600; color: var(--text-muted); line-height: 1.25; }
        .prc__ways b { display: block; margin-top: 3px; font-size: 15px; font-weight: 800; }

        .prc__empty { margin-bottom: 14px; padding: 14px; border-radius: 12px; background: var(--surface-sunken); font-size: 14px; line-height: 1.45; color: var(--text); }
        .prc__empty button { display: block; margin-top: 8px; padding: 6px 0; border: none; background: none; text-align: left; color: var(--green-dark); font-size: 14px; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; }

        .prc__pay { display: grid; grid-template-columns: 26px minmax(0, 1fr); gap: 10px; padding-bottom: 14px; }
        .prc__n { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; background: var(--green-light); color: var(--green-dark); font-size: 13px; font-weight: 800; }
        .prc__payHead { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; padding-top: 3px; font-size: 14.5px; font-weight: 800; line-height: 1.3; }
        .prc__payHead span:last-child { white-space: nowrap; font-size: 16px; }
        .prc__when { margin-top: 1px; font-size: 13px; font-weight: 600; color: var(--green-dark); }
        .prc__row { display: flex; justify-content: space-between; gap: 10px; margin-top: 5px; font-size: 13px; line-height: 1.4; color: var(--text-muted); }
        .prc__row span:last-child { white-space: nowrap; }
        .prc__small { margin: 5px 0 0; font-size: 12.5px; line-height: 1.45; color: var(--text-muted); }
        .prc__tip, .prc__warn { margin: 8px 0 0; padding: 9px 11px; border-radius: 10px; font-size: 12.5px; font-weight: 600; line-height: 1.45; }
        .prc__tip { background: var(--green-light); color: var(--green-dark); }
        .prc__warn { background: var(--coral-light); color: var(--coral-dark); }

        .prc__total { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-top: 14px; border-top: 1px solid var(--border-strong); }
        .prc__total b { display: block; font-size: 15px; font-weight: 800; }
        .prc__total span { display: block; margin-top: 3px; font-size: 12px; line-height: 1.4; color: var(--text-muted); }
        .prc__total strong { font-size: 25px; font-weight: 900; letter-spacing: -.5px; white-space: nowrap; }

        .prc__card.prc__faq { padding-top: 4px; padding-bottom: 4px; }
        .prc__faq details + details { border-top: 1px solid var(--border); }
        .prc__faq summary { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 14px 0; font-size: 14.5px; font-weight: 700; cursor: pointer; list-style: none; }
        .prc__faq summary::-webkit-details-marker { display: none; }
        .prc__faq summary svg { flex-shrink: 0; color: var(--text-muted); transition: transform .15s; }
        .prc__faq details[open] summary svg { transform: rotate(180deg); }
        .prc__faqBody { padding-bottom: 14px; font-size: 13.5px; line-height: 1.5; color: var(--text); }
        .prc__faqBody p { margin: 0 0 8px; }
        .prc__faqBody ol { margin: 0 0 8px; padding-left: 20px; list-style: decimal; }
        .prc__faqBody li { margin-bottom: 4px; }
        @media (max-width: 900px) { .prc { grid-template-columns: minmax(0, 1fr); gap: 14px; } .prc__card { padding: 16px; } }
        @media (prefers-reduced-motion: reduce) { .prc__spin { animation: none; } .prc__faq summary svg { transition: none; } }
      `}</style>
    </div>
    </section>
  );
}

function Field({ label, suffix, value, placeholder, onChange }: {
  label: string; suffix: string; value: string; placeholder: string; onChange: (v: string) => void;
}) {
  return (
    <label className="prc__field">
      <span>{label}</span>
      <div>
        <input type="text" inputMode="decimal" value={value} placeholder={placeholder}
          onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, '').slice(0, 9))} />
        <i>{suffix}</i>
      </div>
    </label>
  );
}

function Way({ on, title, price, onClick }: { on: boolean; title: string; price: string; onClick: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={on} className={on ? 'on' : ''} onClick={onClick}>
      <span>{title}</span><b>{price}</b>
    </button>
  );
}

function Pay({ n, title, when, sum, children }: { n: number; title: string; when: string; sum: string; children?: React.ReactNode }) {
  return (
    <div className="prc__pay">
      <span className="prc__n">{n}</span>
      <div>
        <div className="prc__payHead"><span>{title}</span><span>{sum}</span></div>
        <div className="prc__when">{when}</div>
        {children}
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="prc__row"><span>{k}</span><span>{v}</span></div>;
}

function Faq({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <details>
      <summary>{q}<ChevronDown size={17} strokeWidth={2.4} /></summary>
      <div className="prc__faqBody">{children}</div>
    </details>
  );
}

// ── Автокомплит города СДЭК (порт CityAutocomplete из приложения) ──
// При фокусе в пустое поле — популярные города, при вводе — поиск по
// названию, цифры (3+) — по почтовому индексу.
function CityInput({ city, onSelect }: { city: City | null; onSelect: (c: City | null) => void }) {
  const [query, setQuery] = useState(city?.fullName ?? '');
  const [suggestions, setSuggestions] = useState<City[]>([]);
  const [isPopular, setIsPopular] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const popularRef = useRef<City[] | null>(null);
  const loadingPopularRef = useRef(false);

  async function fetchCities(q: string): Promise<{ cities: City[]; popular?: boolean }> {
    const r = await fetch(`${API_BASE}/cities?q=${encodeURIComponent(q)}`);
    if (!r.ok) throw new Error(`cities ${r.status}`);
    return r.json();
  }

  async function loadPopular() {
    if (popularRef.current?.length) {
      setSuggestions(popularRef.current);
      setIsPopular(true);
      return;
    }
    if (loadingPopularRef.current) return;
    loadingPopularRef.current = true;
    setLoading(true); setFailed(false);
    try {
      const d = await fetchCities('');
      popularRef.current = d?.cities || [];
      setSuggestions(popularRef.current);
      setIsPopular(true);
      setFailed(popularRef.current.length === 0);
    } catch {
      setFailed(true);
    } finally {
      loadingPopularRef.current = false;
      setLoading(false);
    }
  }

  useEffect(() => {
    const q = query.trim();
    if (city && city.fullName === q) return;
    if (q.length < 2 && !/^\d{3,}$/.test(q)) {
      void loadPopular();
      return;
    }
    let cancelled = false;
    setLoading(true); setFailed(false);
    const timer = setTimeout(async () => {
      try {
        const d = await fetchCities(q);
        if (!cancelled) { setSuggestions(d?.cities || []); setIsPopular(false); }
      } catch { if (!cancelled) { setSuggestions([]); setFailed(true); } }
      finally { if (!cancelled) setLoading(false); }
    }, 300);
    return () => { cancelled = true; clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, city]);

  function pick(c: City) {
    onSelect(c);
    setQuery(c.fullName);
    setOpen(false);
  }
  function clear() {
    onSelect(null);
    setQuery('');
    setSuggestions(popularRef.current || []);
    setIsPopular(true);
  }

  return (
    <div className="ci">
      <MapPin size={15} strokeWidth={2.3} className="ci__icon" />
      <input
        type="text"
        className="ci__input"
        value={query}
        placeholder="Город или индекс (например: Казань)"
        onChange={(e) => {
          setQuery(e.target.value);
          if (city) onSelect(null);
          setOpen(true);
        }}
        onFocus={() => { setOpen(true); void loadPopular(); }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
      />
      {loading && <Loader2 size={15} className="prc__spin ci__spin" />}
      {city && !loading && (
        <button type="button" onClick={clear} className="ci__clear" aria-label="Очистить">
          <X size={13} strokeWidth={2.3} />
        </button>
      )}
      {open && (loading || failed || suggestions.length > 0) && (
        <div className="ci__dropdown" role="listbox">
          {loading && suggestions.length === 0 && (
            <div className="ci__status">Загружаем города…</div>
          )}
          {failed && !loading && suggestions.length === 0 && (
            <div className="ci__status">Не удалось загрузить список — попробуйте ещё раз.</div>
          )}
          {isPopular && suggestions.length > 0 && (
            <div className="ci__popularLbl">Популярные города</div>
          )}
          {suggestions.map((c) => (
            <button
              key={c.code}
              type="button"
              onMouseDown={(e) => { e.preventDefault(); pick(c); }}
              className="ci__item"
            >
              <span className="ci__city">{c.city}</span>
              {c.region && <span className="ci__region">{c.region}</span>}
            </button>
          ))}
        </div>
      )}

      <style jsx>{`
        .ci { position: relative; display: flex; align-items: center; }
        :global(.ci__icon) {
          position: absolute;
          left: 13px;
          pointer-events: none;
          color: #9CA3AF;
        }
        .ci__input {
          width: 100%;
          padding: 12px 38px;
          border: 1.5px solid #E5E7EB;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          font-family: inherit;
          color: var(--text-dark);
          outline: none;
          transition: border-color .12s;
        }
        .ci__input:focus { border-color: var(--green); }
        :global(.ci__spin) { position: absolute; right: 12px; color: #9CA3AF; }
        .ci__clear {
          position: absolute;
          right: 9px;
          width: 24px; height: 24px;
          border-radius: 7px;
          border: none;
          background: var(--gray-bg);
          color: var(--text-muted);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
        }
        .ci__dropdown {
          position: absolute;
          top: 100%;
          left: 0; right: 0;
          margin-top: 5px;
          background: #fff;
          border: 1px solid #E5E7EB;
          border-radius: 12px;
          box-shadow: 0 14px 30px -12px rgba(11,15,26,0.22);
          max-height: 280px;
          overflow-y: auto;
          z-index: 50;
        }
        .ci__status {
          padding: 12px 14px;
          font-size: 12.5px;
          font-weight: 500;
          color: var(--text-muted);
        }
        .ci__popularLbl {
          padding: 9px 14px 4px;
          font-size: 10.5px;
          font-weight: 800;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          color: var(--text-muted);
        }
        .ci__item {
          width: 100%;
          padding: 10px 14px;
          background: none;
          border: none;
          text-align: left;
          font-family: inherit;
          cursor: pointer;
          display: flex;
          align-items: baseline;
          gap: 7px;
          transition: background .1s;
        }
        .ci__item:hover { background: var(--gray-bg); }
        .ci__city { font-weight: 700; font-size: 13.5px; color: var(--text-dark); }
        .ci__region { font-size: 11.5px; color: var(--text-muted); }
      `}</style>
    </div>
  );
}
