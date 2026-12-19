'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready */
import { useState } from 'react';
import { MIN_BUYOUT_CNY, parseAmount } from '@/lib/priceCalc';
import { INext } from '../icons';
import { openA7Modal } from '../A7Modal';

// «Список покупок» A7 Ready (#buy → form#draft): позиции с ссылкой, ценой и количеством, сумма в юанях,
// проверка минимума 300 ¥ и одной площадки, копирование списка для приложения. Работает только в браузере:
// на сервер ничего не отправляется, заявку человек оформляет в приложении.
type Row = { id: number; link: string; price: string; qty: string; name: string; variant: string; note: string };
const pricePattern = /^\d{1,7}([,.]\d{1,2})?$/, qtyPattern = /^\d{1,4}$/;
const read = (v: string, rule: RegExp) => (rule.test(v.trim()) ? parseAmount(v) : 0);
const yuan = (n: number) => `${n.toLocaleString('ru-RU')} ¥`;
const ROUTES: Record<string, string> = { 'taobao.com': 'Taobao', 'tb.cn': 'Taobao', '1688.com': '1688', 'poizon.com': 'Poizon', 'dw4.co': 'Poizon', 'dewu.com': 'Poizon', 'tmall.com': 'Tmall', 'pinduoduo.com': 'Pinduoduo', 'yangkeduo.com': 'Pinduoduo' };
function marketplace(link: string): string | null {
  if (!link) return '';
  try {
    const u = new URL(link);
    if (!['https:', 'http:'].includes(u.protocol) || u.username || u.password) return null;
    const key = Object.keys(ROUTES).find((x) => u.hostname === x || u.hostname.endsWith(`.${x}`));
    return key ? ROUTES[key] : u.hostname;
  } catch { return null; }
}
const empty = (id: number): Row => ({ id, link: '', price: '', qty: '1', name: '', variant: '', note: '' });

export default function A7BuyDraft() {
  const [rows, setRows] = useState<Row[]>([empty(1)]);
  const [note, setNote] = useState<string | null>(null);
  const [copyMsg, setCopyMsg] = useState('');
  const [copyText, setCopyText] = useState<string | null>(null);
  const patch = (id: number, p: Partial<Row>) => { setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...p } : r))); setNote(null); setCopyMsg(''); setCopyText(null); };

  let total = 0, complete = true;
  const stores = new Set<string>();
  const groups = new Map<string, { sum: number; ok: boolean; ids: number[] }>();
  rows.forEach((r, i) => {
    const store = marketplace(r.link.trim()), qty = read(r.qty, qtyPattern), price = read(r.price, pricePattern);
    if (store) stores.add(store);
    if (!qty || !price) complete = false;
    total += qty * Math.round(price * 100);
    const g = groups.get(store || 'Без площадки') || { sum: 0, ok: true, ids: [] };
    g.sum += qty * Math.round(price * 100); g.ok = g.ok && !!(qty && price); g.ids.push(i + 1);
    groups.set(store || 'Без площадки', g);
  });
  total /= 100;
  const mixed = stores.size > 1, missing = Math.max(0, Math.round((MIN_BUYOUT_CNY - total) * 100) / 100);
  const hint = mixed ? `Для разных площадок нужны отдельные заявки. Минимум на каждой — ${MIN_BUYOUT_CNY} ¥.`
    : !complete ? 'Укажите цену и количество для каждой позиции.'
      : missing ? `До выкупа не хватает ${yuan(missing)}. Добавьте товар с той же площадки.`
        : 'Минимум для одной площадки набран. Комиссия и доставка считаются отдельно.';
  const totalText = complete ? `Товары на ${yuan(total)}` : `Минимум на заявку — ${MIN_BUYOUT_CNY} ¥`;

  const listText = () => rows.map((r, i) => [
    `Товар ${i + 1}${r.name ? ` · ${r.name}` : ''}`, r.link, r.variant, `${r.qty} шт.${r.price ? ` × ${r.price} ¥` : ''}`, r.note,
  ].filter(Boolean).join('\n')).join('\n\n') + `\n\n${totalText}`;

  async function copy() {
    const text = listText();
    try { await navigator.clipboard.writeText(text); setCopyMsg('Список скопирован. Откройте приложение для оформления.'); }
    catch { setCopyText(text); setCopyMsg('Выделили список. Выберите «Скопировать» или нажмите Ctrl+C / ⌘C.'); }
  }

  return (
    <form id="draft" noValidate onSubmit={(e) => {
      e.preventDefault();
      const form = e.currentTarget;
      if (!form.reportValidity()) return;
      if (missing || mixed || !complete) { setNote(`Список пока не готов. ${hint}`); document.getElementById('draftSummary')?.scrollIntoView({ block: 'center' }); return; }
      openA7Modal('review', undefined, listText());
    }}>
      <div className="flex spread"><h3>Список покупок</h3><a href="/#calculator" id="backCalc">К расчёту <INext /></a></div>
      <p className="localNote">Список останется в этой вкладке. Скопируйте его и перенесите данные в приложение, чтобы оформить заявку.</p>
      <a className="askPhoto" href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"vykup_photo"}'>Только фото? Написать в Telegram&nbsp;↗</a>
      <div id="draftLines">
        {rows.map((r, i) => {
          const store = marketplace(r.link.trim());
          return (
            <section className="purchaseRow" key={r.id}>
              <div className="rowhead">
                <b>Товар {i + 1}{r.name ? ` · ${r.name}` : ''}{r.variant ? ` · ${r.variant}` : ''}</b>
                <button type="button" className="deleteItem" hidden={rows.length === 1} aria-label={`Удалить товар ${i + 1}`} onClick={() => setRows((prev) => prev.filter((x) => x.id !== r.id))}>Удалить</button>
              </div>
              <label>Ссылка на товар<input className="itemUrl" type="url" placeholder="https://…" required maxLength={500} value={r.link}
                onChange={(e) => { e.currentTarget.setCustomValidity(marketplace(e.currentTarget.value.trim()) === null ? 'Проверьте ссылку на товар. Нужен адрес с https:// или http://' : ''); patch(r.id, { link: e.target.value }); }} /></label>
              <small className="marketInfo">{store === null ? 'Проверьте ссылку' : store}</small>
              <div className="orderNumbers">
                <label>Цена за шт., ¥<input className="itemPrice" inputMode="decimal" maxLength={10} required placeholder="0,00" value={r.price}
                  onChange={(e) => { e.currentTarget.setCustomValidity(e.currentTarget.value && !read(e.currentTarget.value, pricePattern) ? 'Введите цену больше нуля, до двух знаков после запятой.' : ''); patch(r.id, { price: e.target.value }); }} /></label>
                <label>Количество<input className="itemQty" type="number" min={1} max={9999} required step={1} value={r.qty}
                  onChange={(e) => { e.currentTarget.setCustomValidity(read(e.currentTarget.value, qtyPattern) ? '' : 'Укажите от 1 до 9 999 штук.'); patch(r.id, { qty: e.target.value }); }} /></label>
              </div>
              <details className="prefs"><summary>Название, размер и пожелания</summary>
                <label>Название товара<input className="itemName" maxLength={200} value={r.name} onChange={(e) => patch(r.id, { name: e.target.value })} /></label>
                <label>Размер и цвет<input className="itemVariant" maxLength={60} value={r.variant} onChange={(e) => patch(r.id, { variant: e.target.value })} /></label>
                <label>Комментарий<textarea className="itemNote" rows={2} maxLength={220} value={r.note} onChange={(e) => patch(r.id, { note: e.target.value })} /></label>
              </details>
            </section>
          );
        })}
      </div>
      <button className="textlink" type="button" id="addDraft" onClick={() => setRows((prev) => [...prev, empty(Math.max(...prev.map((x) => x.id)) + 1)])}>+ Добавить товар</button>
      <div id="draftSummary" className={mixed || (complete && missing) ? 'warning' : undefined}>
        <strong id="total">{totalText}</strong><span id="draftNote" role="status">{note ?? hint}</span>
      </div>
      <div id="splitList6" hidden={!mixed}>
        {mixed && [...groups].map(([name, g]) => (
          <div key={name}><span>{name} · № {g.ids.join(', ')}</span><b>{g.ok ? yuan(g.sum / 100) : 'Уточните цену и количество'}</b>
            {g.ok && g.sum < MIN_BUYOUT_CNY * 100 && <small>Не хватает {yuan((MIN_BUYOUT_CNY * 100 - g.sum) / 100)}</small>}</div>
        ))}
      </div>
      <div className="draftActs">
        <button type="submit" id="checkList" className="btn">Проверить список</button>
        <button type="button" id="copyList" className="btn line" onClick={copy}>Скопировать</button>
      </div>
      <small id="copyMsg" role="status">{copyMsg}</small>
      <textarea id="copyText" rows={5} readOnly aria-label="Данные для копирования" hidden={copyText === null} value={copyText ?? ''}
        ref={(el) => { if (el && copyText !== null) { el.focus(); el.select(); } }} />
    </form>
  );
}
