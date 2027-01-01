'use client';
/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7: обычные ссылки, как на taopost.ru */
import { MIN_BUYOUT_CNY } from '@/lib/priceCalc';
import { BY_REGISTER } from '@/lib/by';
import { useFlow } from '../a7/home/HomeFlow';
import { INext, IUp } from '../a7/icons';

const STEPS = {
  self: [
    ['Получите адрес', 'Зарегистрируйтесь по номеру +375 и выберите страну «Беларусь». В кабинете появятся адрес склада в Китае и ваш код.'],
    ['Оформите покупку', 'Укажите адрес склада в магазине и оплатите товар. Затем добавьте трек-номер в кабинет.'],
    ['Отправьте в Минск', 'Когда покупки придут на склад, соберите их в одну посылку и выберите доставку в Беларусь.'],
  ],
  help: [
    ['Скопируйте ссылку', 'Выберите товар и сохраните фото с нужным цветом, размером и ценой.'],
    ['Заполните заявку', `Добавьте товары в приложении TaoPost. Минимальная сумма с одной площадки — ${MIN_BUYOUT_CNY} ¥.`],
    ['Оплатите счёт', 'Проверьте счёт и оплатите выкуп. Когда товары придут на склад, оформите доставку в Беларусь.'],
  ],
};

export default function ByHow() {
  const { flow, setFlow } = useFlow();
  return (
    <section className="cream" id="how">
      <div className="wrap block halves">
        <div>
          <h2>Как заказать <br />из Китая</h2>
          <div className="switch" role="group" aria-label="Способ покупки">
            <button type="button" aria-pressed={flow === 'self'} onClick={() => setFlow('self')}>Куплю сам</button>
            <button type="button" aria-pressed={flow === 'help'} onClick={() => setFlow('help')}>Нужен выкуп</button>
          </div>
          <p id="flowNote">{flow === 'self'
            ? 'Вы платите продавцу сами, а мы принимаем покупку на складе в Китае и везём в Минск.'
            : 'Пришлите ссылку, и мы купим товар за вас. Комиссия — 10 %, минимум 500 ₽. От 15 000 ₽ — 7 %, от 35 000 ₽ — 5 %.'}</p>
          <div className="flowActions">
            <a className="btn" href={BY_REGISTER} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"by_how"}'>{flow === 'self' ? 'Получить адрес склада' : 'Оформить выкуп'} <IUp /></a>
            <a id="flowLink" className="textlink" href="/#calculator">Рассчитать стоимость <INext /></a>
          </div>
        </div>
        <div className="steps7">
          <ol id="steps" aria-live="polite" data-mode={flow}>
            {STEPS[flow].map(([t, d]) => <li key={t}><div><b>{t}</b><p>{d}</p></div></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
