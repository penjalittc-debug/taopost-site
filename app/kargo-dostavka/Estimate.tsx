'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Calculator, CheckCircle2, Link2, PackageOpen } from 'lucide-react';
import {
  BUYER_PACKAGING,
  BUYER_TARIFFS,
  CARGO_MIN_KG,
  MAIN_PACKAGING_IDS,
  USD_MARKUP_RUB,
  bandLabel,
  buyerQuote,
} from '@/lib/cargoTariffs';
import { collectTraffic } from '@/lib/traffic';
import { ymReachGoal } from '@/lib/metrika';
import type { CargoCity } from '@/lib/cargoCities';
import s from './opt.module.css';

const preview = process.env.NEXT_PUBLIC_OPT_PREVIEW === '1';
const fmt = (v: number) => v.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
const usd = (v: number) => fmt(v) + ' $';
const number = (v: string) =>
  /^\d{1,8}([,.]\d{1,6})?$/.test(v.trim()) ? Number(v.replace(',', '.')) : 0;
const integer = (v: string) => (/^\d{1,8}$/.test(v.trim()) ? Number(v) : 0);
const blank = { kg: '', m3: '', boxes: '', units: '', pack: 'box', tariff: 'special' };
const defaultExample = { ...blank, kg: '300', m3: '1,5', boxes: '10', units: '500' };
const packs = BUYER_PACKAGING.filter((p) => MAIN_PACKAGING_IDS.includes(p.id));

export default function Estimate({ city }: { city?: CargoCity } = {}) {
  const regional = city && city.slug !== 'moskva';
  const x = city?.sample;
  const example = x
    ? {
        kg: String(x[0]),
        m3: String(x[1]).replace('.', ','),
        boxes: String(x[2]),
        units: String(x[3]),
        pack: x[4],
        tariff: x[5],
      }
    : defaultExample;
  const [fx, setFx] = useState('');
  const [date, setDate] = useState('');
  const [local, setLocal] = useState('');
  const edited = useRef(false);
  useEffect(() => {
    if (window.location.protocol === 'file:') return;
    const abort = new AbortController();
    fetch('/api/cargo-rate', { signal: abort.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((y) => {
        if (!edited.current && !abort.signal.aborted && y?.cb > 0) {
          setFx(String(y.cb).replace('.', ','));
          setDate(y.date);
        }
      })
      .catch(() => {});
    return () => abort.abort();
  }, []);
  const rub = (value: number) => Math.round(value).toLocaleString('ru-RU') + ' ₽';
  const rate = number(fx) > 0 ? number(fx) + USD_MARKUP_RUB : 0;
  const domestic = number(local);

  const [fields, setFields] = useState(example);
  const [demo, setDemo] = useState(true);
  const [byLink, setByLink] = useState(false);
  const [via, setVia] = useState('telegram');
  const [status, setStatus] = useState<
    'idle' | 'invalid' | 'sending' | 'error' | 'done' | 'preview'
  >('idle');
  const started = useRef(false);
  const [attach, setAttach] = useState(false);
  const { kg, m3, boxes, units, pack, tariff } = fields;
  const w = number(kg),
    v = number(m3),
    n = integer(boxes),
    count = integer(units);
  const current = BUYER_TARIFFS.find((t) => t.id === tariff)!;
  const small = w > 0 && w < CARGO_MIN_KG;
  const valid = w >= CARGO_MIN_KG && v > 0 && n > 0 && (!units || count > 0);
  const q =
    valid && !byLink
      ? buyerQuote({
          tariffId: tariff,
          weightKg: w,
          volumeM3: v,
          places: n,
          mainPackagingId: pack,
          extraPackagingIds: [],
        })
      : null;
  const details = q
    ? [w + ' кг', m3 + ' м³', n + ' мест', count ? count + ' шт.' : ''].filter(Boolean).join(', ')
    : '';
  const include = !!q && attach;
  function update(key: keyof typeof blank, value: string) {
    setFields({ ...fields, [key]: value });
    setDemo(false);
    if (!started.current) {
      ymReachGoal('opt_calc_used', { route: city?.slug ?? 'base' });
      ymReachGoal('tp_cargo_calc', { route: city?.slug ?? 'base' });
      started.current = true;
    }
  }
  function switchMode(link: boolean) {
    setByLink(link);
    setAttach(false);
    if (link) ymReachGoal('opt_link_start');
  }
  function reset(sample: boolean) {
    setFields(sample ? example : blank);
    setLocal('');
    setDemo(sample);
    setAttach(false);
  }
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) || '').trim();
    if (
      !/^[+0-9 ()-]+$/.test(get('phone')) ||
      !/^\d{10,15}$/.test(get('phone').replace(/\D/g, '')) ||
      get('product').length < 3
    ) {
      setStatus('invalid');
      return;
    }
    const payload = {
      b2b: true,
      opt: true,
      toCity: get('city'),
      weight: include ? String(w) : undefined,
      contact: get('contact'),
      phone: get('phone'),
      contactVia: via,
      messenger: via === 'max' ? get('phone') : get('messenger'),
      website: get('website'),
      volume: include ? details : 'Уточнить по товару',
      category: include && q ? q.tariff.name : 'По описанию',
      description: [
        'TaoPost Опт · ' + get('city'),
        get('product'),
        include && q
          ? [
              details,
              q.tariff.name,
              q.packagingLines[0].name,
              'перевозка ' + usd(q.deliveryUsd),
              'упаковка ' + usd(q.packagingUsd),
              'разгрузка ≈ ' + usd(q.unloadingUsd),
              'до Москвы ≈ ' + usd(q.totalUsd),
              rate ? 'Курс для примера ' + rate.toFixed(4).replace('.', ',') + ' ₽/$' : '',
              domestic ? 'Оценка клиента по России ' + rub(domestic) : '',
            ]
              .filter(Boolean)
              .join(' · ')
          : '',
      ].join('\n'),
      needBuyout: data.has('buyout'),
      needDocs: data.has('docs'),
      traffic: collectTraffic(),
      page: window.location.pathname,
    };
    if (preview) {
      setStatus('preview');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/calculator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = res.ok ? await res.json() : null;
      if (!result?.ok) throw Error();
      setStatus('done');
      const event = {
        route: city?.slug ?? 'base',
        mode: include ? 'estimate' : 'product',
        contactVia: via,
      };
      ymReachGoal('opt_form_submit', event);
      if (result.cargoRecorded === true && payload.traffic?.utmSource !== 'qa_release') {
        ymReachGoal('tp_cargo_lead', event);
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <section className={s.calc} id="calc">
        <div className={s.cap}>
          <div>
            <h2>Расчёт доставки</h2>
            {city && demo && !byLink && <p className={s.note}>Пример · {city.example}</p>}
          </div>
          <div className={s.toggle}>
            <button aria-pressed={!byLink} onClick={() => switchMode(false)}>
              <Calculator size={17} />
              По параметрам
            </button>
            <button aria-pressed={byLink} onClick={() => switchMode(true)}>
              <Link2 size={18} />
              По ссылке
            </button>
          </div>
        </div>
        {byLink ? (
          <div className={s.assist}>
            <PackageOpen size={35} />
            <p>
              Скопируйте ссылку с 1688, Taobao или другого сайта в заявку ниже. Укажите количество и
              город. Вес и размеры уточним у поставщика.
            </p>
            <a className={s.primary} href="#opt-form">
              Указать товар <ArrowRight size={18} />
            </a>
          </div>
        ) : (
          <div className={s.grid}>
            <div>
              <div className={s.fields}>
                <label>
                  Вид груза
                  <select value={tariff} onChange={(e) => update('tariff', e.target.value)}>
                    {BUYER_TARIFFS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.id === 'special' ? 'Один вид товара · спецтариф' : t.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Упаковка
                  <select value={pack} onChange={(e) => update('pack', e.target.value)}>
                    {packs.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} · {usd(p.usd)}
                      </option>
                    ))}
                  </select>
                </label>
                {(
                  [
                    ['kg', 'Вес партии, кг', '300'],
                    ['m3', 'Объём, м³', '1,5'],
                    ['boxes', 'Грузовых мест', '10'],
                    ['units', 'Товаров, шт.', 'Необязательно'],
                  ] as const
                ).map(([key, label, placeholder]) => (
                  <label key={key}>
                    {label}
                    <input
                      type="text"
                      inputMode={key === 'boxes' || key === 'units' ? 'numeric' : 'decimal'}
                      value={fields[key]}
                      maxLength={12}
                      placeholder={placeholder}
                      onChange={(e) => update(key, e.target.value)}
                    />
                  </label>
                ))}
              </div>
              <div className={s.hints}>
                <span>{demo ? 'Пример партии' : 'Общий вес и объём с упаковкой'}</span>
                <button onClick={() => reset(!demo)}>
                  {demo ? 'Очистить поля' : 'Показать пример'}
                </button>
              </div>
              <details className={s.rates}>
                <summary>Тарифы для выбранного груза</summary>
                <table>
                  <thead>
                    <tr>
                      <th>{current.kind === 'weight' ? 'Вес' : 'Плотность'}</th>
                      <th>Перевозка до Москвы</th>
                    </tr>
                  </thead>
                  <tbody>
                    {current.bands
                      .filter((b) => current.kind === 'density' || !b.to || b.to > CARGO_MIN_KG)
                      .map((b) => (
                        <tr key={b.from} className={q?.band === b ? s.active : undefined}>
                          <td>
                            {bandLabel(
                              current.kind === 'weight'
                                ? { ...b, from: Math.max(b.from, CARGO_MIN_KG) }
                                : b,
                              current.kind
                            )}
                          </td>
                          <td>
                            {usd(b.usd)}/{b.perM3 ? 'м³' : 'кг'}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
                <p className={s.note}>
                  На границе диапазонов действует следующая ставка. Упаковка и разгрузка
                  оплачиваются отдельно.
                </p>
              </details>
              <div className={s.ruble}>
                <label>
                  Курс ЦБ, ₽ за доллар
                  <input
                    inputMode="decimal"
                    maxLength={10}
                    value={fx}
                    placeholder="Укажите курс ЦБ"
                    onChange={(e) => {
                      edited.current = true;
                      setFx(e.target.value);
                      setDate('');
                    }}
                  />
                </label>
                {regional && (
                  <label>
                    Москва → {city.name}, ₽
                    <input
                      inputMode="decimal"
                      maxLength={10}
                      value={local}
                      placeholder="Если известна цена ТК"
                      onChange={(e) => setLocal(e.target.value)}
                    />
                  </label>
                )}
              </div>
              {date && <p className={s.note}>Курс ЦБ от {date}. Можно изменить для расчёта.</p>}
              {((fx && !rate) || (local && !domestic)) && (
                <p role="alert">Введите положительное число без пробелов.</p>
              )}
              <p className={s.note}>
                Оплата в рублях по курсу ЦБ + {USD_MARKUP_RUB} ₽ за доллар на день оплаты. Выкуп,
                документы и страховка оплачиваются отдельно.{' '}
                {regional
                  ? 'Для оценки до вашего города введите цену транспортной компании или запросите её у менеджера.'
                  : 'Доставка из Москвы в другие города оплачивается отдельно.'}
              </p>
            </div>
            <div className={s.total} aria-live="polite">
              {q ? (
                <>
                  <div>
                    {demo ? 'Пример до Москвы' : 'До Москвы'} <strong>≈ {usd(q.totalUsd)}</strong>
                  </div>
                  {count > 0 && (
                    <small>≈ {usd(q.totalUsd / count)} за штуку · только логистика</small>
                  )}
                  <div>
                    Перевозка · {fmt(q.band.usd)} $/{q.band.perM3 ? 'м³' : 'кг'}
                    <b>{usd(q.deliveryUsd)}</b>
                  </div>
                  <div>
                    Упаковка · {n} × {usd(q.packagingLines[0].usd)}
                    <b>{usd(q.packagingUsd)}</b>
                  </div>
                  <div>
                    Разгрузка <b>≈ {usd(q.unloadingUsd)}</b>
                  </div>
                  {rate > 0 && (
                    <div>
                      До Москвы в рублях <b>≈ {rub(rate * q.totalUsd)}</b>
                    </div>
                  )}
                  {regional &&
                    (domestic > 0 && rate > 0 ? (
                      <p className={s.subtotal}>
                        С доставкой {city.nameIn} по вашей оценке ТК{' '}
                        <b>≈ {rub(rate * q.totalUsd + domestic)}</b>
                        {count > 0 && (
                          <small>≈ {fmt((rate * q.totalUsd + domestic) / count)} ₽ за штуку</small>
                        )}
                      </p>
                    ) : (
                      <p className={s.subtotal}>От Москвы {city.nameIn} — отдельный расчёт.</p>
                    ))}
                  <a
                    className={s.primary}
                    href="#opt-form"
                    onClick={() => {
                      setAttach(true);
                      ymReachGoal('opt_calc_to_form', { tariff });
                    }}
                  >
                    Уточнить стоимость <ArrowRight size={18} />
                  </a>
                </>
              ) : small ? (
                <>
                  <h3>Партия до {CARGO_MIN_KG} кг</h3>
                  <p>Для этого веса посмотрите условия доставки небольших посылок.</p>
                  <a className={s.primary} href="/tarify">
                    Тарифы TaoPost <ArrowRight size={18} />
                  </a>
                </>
              ) : (
                <>
                  <h3>Укажите параметры</h3>
                  <p>
                    Нужны вес от {CARGO_MIN_KG} кг, объём больше нуля и целое число мест. Количество
                    товаров можно оставить пустым.
                  </p>
                  <button className={s.primary} onClick={() => switchMode(true)}>
                    Не знаю размеры
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </section>
      <section id="opt-form" className={s.request}>
        <div>
          <h2>Заявка на расчёт</h2>
          <p>
            Менеджер проверит условия для вашего товара и уточнит стоимость{' '}
            {city ? city.nameIn : 'до нужного города'}. Регистрация не нужна.
          </p>
          <a
            className={s.secondary}
            href="https://t.me/Taopostchat_official"
            data-ym-goal="opt_telegram_click"
          >
            Написать в Telegram <ArrowRight size={17} />
          </a>
          <p className={s.note}>
            Можете прислать ссылку или описать, что планируете закупать. Например, «500 хлопковых
            футболок, нужны выкуп и доставка в Казань».
          </p>
          {preview && <p className={s.note}>Предпросмотр · Заявки не отправляются.</p>}
        </div>
        {status === 'done' ? (
          <div role="status">
            <CheckCircle2 />
            <h3>Заявка принята</h3>
            <p>Менеджер ответит в {via === 'telegram' ? 'Telegram' : 'Max'}.</p>
          </div>
        ) : (
          <form
            onSubmit={send}
            className="ym-hide-content"
            onChange={() => {
              if (status === 'preview' || status === 'error') setStatus('idle');
            }}
          >
            <fieldset disabled={status === 'sending'}>
              {q && (
                <label className={s.check}>
                  <input
                    type="checkbox"
                    checked={attach}
                    onChange={(e) => setAttach(e.target.checked)}
                  />
                  Приложить {demo ? 'пример' : 'расчёт'} · {details} · ≈ {usd(q.totalUsd)}
                </label>
              )}
              <label>
                Товар и количество
                <textarea
                  name="product"
                  required
                  maxLength={1200}
                  rows={3}
                  onChange={(e) =>
                    e.target.setCustomValidity(
                      e.target.value.trim().length < 3 ? 'Добавьте ссылку или описание товара' : ''
                    )
                  }
                  placeholder="Ссылка на товар или описание партии"
                />
              </label>
              <div className={s.pair}>
                <label>
                  Город получения
                  <input
                    required
                    type="text"
                    name="city"
                    defaultValue={city?.name ?? ''}
                    maxLength={90}
                    pattern=".*\S.*"
                    autoComplete="address-level2"
                    placeholder="Москва"
                  />
                </label>
                <label>
                  Ваше имя
                  <input
                    required
                    type="text"
                    name="contact"
                    maxLength={80}
                    pattern=".*\S.*"
                    autoComplete="name"
                    placeholder="Имя"
                  />
                </label>
                <label>
                  Телефон
                  <input
                    required
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="+7 900 000 00 00"
                    maxLength={24}
                    onChange={(e) =>
                      e.target.setCustomValidity(
                        /^[+0-9 ()-]+$/.test(e.target.value) &&
                          /^\d{10,15}$/.test(e.target.value.replace(/\D/g, ''))
                          ? ''
                          : 'Введите номер телефона из 10–15 цифр'
                      )
                    }
                  />
                </label>
                <label>
                  Где ответить
                  <select value={via} onChange={(e) => setVia(e.target.value)}>
                    <option value="telegram">Telegram</option>
                    <option value="max">Max</option>
                  </select>
                </label>
              </div>
              {via === 'telegram' && (
                <label>
                  Имя пользователя Telegram
                  <input
                    name="messenger"
                    type="text"
                    required
                    maxLength={33}
                    placeholder="@username"
                    pattern="@?[A-Za-z][A-Za-z0-9_]{3,31}"
                    title="Ник латиницей, например @username"
                  />
                </label>
              )}
              <input name="website" type="hidden" value="" />
              <div className={s.options}>
                <label className={s.check}>
                  <input type="checkbox" name="buyout" />
                  Нужен выкуп
                </label>
                <label className={s.check}>
                  <input type="checkbox" name="docs" />
                  Нужны документы
                </label>
              </div>
              <label className={s.check}>
                <input type="checkbox" required />
                <span>
                  Соглашаюсь на обработку персональных данных по{' '}
                  <a href="/privacy" target="_blank" rel="noopener noreferrer">
                    политике TaoPost
                  </a>
                </span>
              </label>
              <button className={s.primary} type="submit">
                {status === 'sending'
                  ? 'Отправляем…'
                  : preview
                  ? 'Проверить заявку'
                  : 'Отправить заявку'}{' '}
                <ArrowRight size={18} />
              </button>
              {status === 'invalid' && (
                <p role="alert">Проверьте номер телефона и описание товара.</p>
              )}
              {status === 'error' && (
                <p role="alert">
                  Не удалось отправить. Повторите попытку или{' '}
                  <a href="https://t.me/Taopostchat_official">напишите в Telegram</a>.
                </p>
              )}
              {status === 'preview' && (
                <p role="status">Заявка заполнена. В предпросмотре данные остаются у вас.</p>
              )}
            </fieldset>
          </form>
        )}
      </section>
    </>
  );
}
