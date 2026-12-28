'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете и прежней шапке сайта */
import { useMemo, useState } from 'react';
import { IBack, INext, IUp } from '../icons';

const REGISTER = 'https://app.taopost.ru/auth?mode=register&src=site';
const APP = 'https://app.taopost.ru/?src=site';
/* eslint-disable @next/next/no-img-element */

// ── «Первая покупка в Китае» (#guide) для /kak-zakazat-iz-kitaya ──
const STORES: { name: string; img: string; read: [string, string] }[] = [
  { name: 'Taobao', img: '/a7/brand-fb852153f3f8.svg', read: ['Как выбрать товар на Taobao', '/blog/kak-zakazat-s-taobao-v-rossiyu'] },
  { name: 'Poizon', img: '/a7/image-f638f12c4ba5.png', read: ['Как заказать с Poizon', '/blog/kak-zakazat-s-poizon-iz-rossii-2026'] },
  { name: '1688', img: '/a7/image-a5712b2ec6de.png', read: ['Как купить на 1688', '/blog/kak-zakazat-optom-s-1688-2026'] },
  { name: 'Pinduoduo', img: '/a7/image-9f6835c7e221.jpg', read: ['Как заказать с Pinduoduo', '/blog/kak-zakazat-s-pinduoduo-v-rossiyu'] },
  { name: 'Tmall', img: '/a7/image-c417cc92a4f1.jpg', read: ['Покупки на Tmall', '/tmall'] },
];
export function A7Guide() {
  const [store, setStore] = useState(0);
  const [flow, setFlow] = useState<'self' | 'help'>('self');
  const st = STORES[store];
  return (
    <main className="wrap sub public" id="screen-guide">
      <div className="subnav">
        <a href="/" className="crumb"><IBack /> На главную</a>
        <div><a href="/tarify">Тарифы</a><a href="/kak-zakazat-iz-kitaya" aria-current="page">Как заказать</a><a href="/faq">Помощь</a><a href="/business">Для бизнеса</a></div>
      </div>
      <h1 tabIndex={-1}>Как заказать товары из Китая</h1>
      <p className="lead">Выберите магазин и способ оплаты. Подскажем, как оформить заказ и где забрать посылку.</p>
      <div id="first7">
        <div className="start7">
          <h2><span>01</span> Где покупаете?</h2>
          <div id="stores7" role="group" aria-label="Магазин">
            {STORES.map((s, i) => (
              <button key={s.name} type="button" aria-pressed={i === store} onClick={() => setStore(i)}><img src={s.img} alt="" />{s.name}</button>
            ))}
          </div>
          <a id="read7" className="jump7" href={st.read[1]}>{st.read[0]} →</a>
          <a href="/business" id="batch7" className="jump7" hidden={st.name !== '1688'}>Оптовая партия · отдельный расчёт →</a>
        </div>
        <div className="pay7">
          <h2><span>02</span> Как будете платить?</h2>
          <p>Если можете оплатить товар продавцу, покупайте сами. Для оплаты в рублях без китайской карты выберите выкуп.</p>
        </div>
      </div>
      <div className="switch" role="group" aria-label="Кто покупает">
        <button type="button" aria-pressed={flow === 'self'} onClick={() => setFlow('self')}>Куплю сам</button>
        <button type="button" aria-pressed={flow === 'help'} onClick={() => setFlow('help')}>Нужен выкуп</button>
      </div>
      <div className="pubSplit" hidden={flow !== 'self'}>
        <div className="pubPanel">
          <span aria-hidden="true" className="object o-pin" />
          <div className="pubKicker">Покупаю сам · {st.name}</div>
          <h2>Ваш адрес в Китае</h2>
          <p>Получите адрес склада и личный код после регистрации. Продавец отправит туда вашу покупку.</p>
          <a className="btn" href={REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"guide"}'>Получить адрес склада <IUp /></a>
        </div>
        <div className="infoRows">
          <div><span aria-hidden="true" className="object o-pin" /><div><b>Вставьте адрес в магазине</b><p>Скопируйте адрес склада и личный код из кабинета. Вставьте их в данные доставки в магазине и оплатите товар.</p></div></div>
          <div><span aria-hidden="true" className="object o-phone" /><div><b>Добавьте трек-номер</b><p>После отправки продавцом укажите трек в кабинете. По нему склад найдёт вашу покупку.</p></div></div>
          <div><span aria-hidden="true" className="object o-box" /><div><b>Соберите посылку</b><p>После приёмки можно объединить покупки из разных магазинов и выбрать доставку.</p></div></div>
        </div>
      </div>
      <div className="pubSplit" hidden={flow !== 'help'}>
        <div className="pubPanel">
          <span aria-hidden="true" className="object o-bag" />
          <div className="pubKicker">Выкуп за рубли · {st.name}</div>
          <h2>Покупка по ссылке</h2>
          <p>Подготовьте фото и ссылку продавца. Для выкупа нужно от 300 ¥ с одной площадки.</p>
          <a className="btn" href="/vykup-tovarov">Подготовить выкуп <INext /></a>
        </div>
        <div className="infoRows">
          <div><span aria-hidden="true" className="object o-link" /><div><b>Выберите товар</b><p>Скопируйте ссылку и сохраните фото с ценой, цветом и размером.</p></div></div>
          <div><span aria-hidden="true" className="object o-phone" /><div><b>Отправьте заявку</b><p>Укажите в приложении количество, характеристики и пожелания. Проверьте счёт перед оплатой.</p></div></div>
          <div><span aria-hidden="true" className="object o-truck" /><div><b>Оформите отправку</b><p>Когда покупки поступят на склад, выберите посылки и способ доставки в Россию.</p></div></div>
        </div>
      </div>
      <div className="pubCards">
        <a className="pubCard" href="/#calculator"><span aria-hidden="true" className="object o-calc" /><div><strong>Сколько стоит доставка</strong><p>Рассчитать по весу и городу.</p></div><INext /></a>
        <a className="pubCard" href={st.read[1]}><span aria-hidden="true" className="object o-book" /><div><strong>Гид по {st.name}</strong><p>От выбора до покупки.</p></div><INext /></a>
        <a className="pubCard" href="/poizon"><span aria-hidden="true" className="object o-shoe" /><div><strong>Перейти к Poizon</strong><p>Подборка товаров.</p></div><INext /></a>
      </div>
    </main>
  );
}

// ── «Чем помочь?» (#answers) для /faq: вопросы — действующий список сайта (он же в разметке FAQPage) ──
export function A7Answers({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const [q, setQ] = useState('');
  const norm = (v: string) => v.toLowerCase().replace(/ё/g, 'е');
  const shown = useMemo(() => faqs.map((f) => !q.trim() || norm(`${f.question} ${f.answer}`).includes(norm(q.trim()))), [q, faqs]);
  const none = shown.every((x) => !x);
  return (
    <main className="wrap sub public" id="screen-answers">
      <div className="subnav">
        <a href="/" className="crumb"><IBack /> На главную</a>
        <div><a href="/tarify">Тарифы</a><a href="/kak-zakazat-iz-kitaya">Как заказать</a><a href="/faq" aria-current="page">Помощь</a><a href="/business">Для бизнеса</a></div>
      </div>
      <h1 tabIndex={-1}>Чем помочь?</h1>
      <p className="lead">Найдите ответ или свяжитесь с командой TaoPost.</p>
      <div className="answerLayout" id="faq">
        <div>
          <label className="sr" htmlFor="queryFAQ">Поиск по вопросам</label>
          <input type="search" id="queryFAQ" placeholder="Например, вес или трек-номер" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="faqSearch7">
            {['страховка', 'возврат', 'где посылка'].map((t, i) => (
              <button key={t} type="button" onClick={() => setQ(t)}>{['Страховка', 'Возврат', 'Где посылка?'][i]}</button>
            ))}
          </div>
          <div className="sr" id="faqState7" role="status">{q.trim() ? `Найдено: ${shown.filter(Boolean).length}` : ''}</div>
          <div id="answerList">
            {faqs.map((f, i) => (
              <details key={f.question} hidden={!shown[i]} open={i === 0 && !q}><summary>{f.question}</summary><p>{f.answer}</p></details>
            ))}
          </div>
          <p hidden={!none} id="noAnswer">По этому запросу ничего не нашли. Измените запрос или <a className="textlink" href="/kontakty">свяжитесь с поддержкой</a>.</p>
        </div>
        <aside>
          <div className="pubPanel">
            <span aria-hidden="true" className="object o-mail" />
            <div className="pubKicker">Поддержка TaoPost</div>
            <h2>Связаться с нами</h2>
            <p>В чате можно уточнить условия выкупа или доставки. Данные заказа сообщайте только в личной переписке.</p>
            <a className="btn" href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"faq"}'>Открыть Telegram <IUp /></a>
          </div>
          <a className="contact" href="mailto:support@taopost.ru">support@taopost.ru</a>
          <a className="contact" href="tel:+79776967778" data-ym-goal="phone_click" data-ym-params='{"place":"faq"}'>+7 977 696-77-78</a>
        </aside>
      </div>
      <div className="pubCards">
        <a className="pubCard" href="/garantii"><span aria-hidden="true" className="object o-shield" /><div><strong>Гарантии</strong><p>Стоимость и условия.</p></div><INext /></a>
        <a className="pubCard" href="/vozvrat"><span aria-hidden="true" className="object o-box" /><div><strong>Возврат</strong><p>Как сообщить о проблеме.</p></div><INext /></a>
        <a className="pubCard" href={APP} target="_blank" rel="noopener noreferrer"><span aria-hidden="true" className="object o-phone" /><div><strong>Отследить заказ</strong><p>Где найти статус.</p></div><IUp /></a>
      </div>
    </main>
  );
}

// ── «Возврат и претензии» (#returns) для /vozvrat; полная политика — ниже на странице без правок ──
const CASES: [string, string, string, string][] = [
  ['До выкупа', 'Отмените заявку', 'Свяжитесь с поддержкой в приложении до покупки товара. При отмене на этом этапе сумма возвращается полностью.', 'Номер заявки и товар, от которого хотите отказаться.'],
  ['На складе', 'Успейте до упаковки', 'Если товар уже куплен, действуют правила продавца. Напишите в чат до упаковки отправления. Возвращаем сумму, которую перечислит продавец. Комиссия за выкуп и доставка продавца по Китаю не возвращаются. Уточните плату за возврат в чате.', 'Трек-номер, причина обращения и фото товара, если виден брак.'],
  ['Уже в России', 'Сообщите о проблеме', 'Обратной отправки в Китай нет. По браку или неполной комплектации TaoPost поможет с обращением к продавцу. Заявите о проблеме в течение 14 дней после получения.', 'Номер отправки, трек-номер, фото упаковки и товара, описание проблемы.'],
  ['Повреждение', 'Зафиксируйте повреждение', 'Если упаковка повреждена, попросите сотрудника СДЭК составить акт при выдаче. За повреждения после передачи в СДЭК отвечает перевозчик. По гарантии TaoPost напишите нам в течение 3 дней после получения.', 'Номер отправки и трек-номер, фото закрытой коробки со всех сторон и этикетки. Снимите распаковку одним видео с видимым номером отправки.'],
];
export function A7Returns() {
  const [tab, setTab] = useState(0);
  return (
    <main className="wrap sub public service" id="screen-returns">
      <div className="subnav">
        <a href="/" className="crumb"><IBack /> На главную</a>
        <div><a href="/taobao">Маркетплейсы</a><a href="/o-kompanii">О компании</a><a href="/garantii">Гарантии</a><a href="/vozvrat" aria-current="page">Возврат</a></div>
      </div>
      <h1 tabIndex={-1}>Возврат и претензии</h1>
      <p className="lead">Выберите ситуацию, чтобы узнать, что делать и какие материалы подготовить.</p>
      <div className="caseTabs" role="group" aria-label="Ваша ситуация">
        {CASES.map(([label], i) => <button key={label} type="button" data-case={i} aria-pressed={tab === i} onClick={() => setTab(i)}>{label}</button>)}
      </div>
      <div aria-live="polite">
        {CASES.map(([, title, text, prep], i) => (
          <div key={title} className="caseGrid" id={`case${i}`} hidden={tab !== i}>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
              <a className="btn" href={APP} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"returns"}'>Открыть приложение <IUp /></a>
              <small>В кабинете откройте чат поддержки.</small>
            </div>
            <aside><span className="object o-mail" aria-hidden="true" /><h3>Что подготовить</h3><p>{prep}</p></aside>
          </div>
        ))}
      </div>
      <details><summary>Когда вернутся деньги?</summary><p>На баланс — до 5 рабочих дней, на карту — до 10 рабочих дней. В зависимости от ситуации срок начинается с отказа до выкупа, поступления денег от продавца или решения по претензии.</p></details>
      <div className="legalLinks">
        <a className="textlink" href="#politika">Полная политика возврата <INext /></a>
        <a className="textlink" href="/oferta-vykup">Оферта на выкуп <INext /></a>
        <a className="textlink" href="/garantii">Гарантия сохранности <INext /></a>
      </div>
    </main>
  );
}
