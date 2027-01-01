/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете */
import { INext } from './icons';
import FooterLogin from './FooterLogin';
import { BY_APP, IS_BY } from '@/lib/by';

// Подвал A7 Ready (source/index.html → footer): надпись, четыре колонки, нижняя строка — как в макете.
// В конце колонок оставлены ссылки на страницы сайта, которых нет в макете (площадки, услуги, документы):
// без них страницы потеряли бы внутренние ссылки из подвала (техническое SEO).
const COLS: [string, [string, string][]][] = IS_BY ? [
  ['Покупки', [['/kak-zakazat', 'Как заказать'], ['/taobao', 'Taobao'], ['/pinduoduo', 'Pinduoduo'], ['/1688', '1688'], ['/poizon', 'Poizon']]],
  ['Доставка', [['/#calculator', 'Калькулятор'], ['/tarify', 'Тарифы до Минска']]],
  ['TaoPost', [['/blog', 'Статьи'], ['/voprosy', 'Частые вопросы'], ['/kontakty', 'Контакты'], ['https://taopost.ru', 'Сайт для России']]],
  ['Клиентам', [['/dokumenty', 'Документы']]],
] : [
  ['Покупки', [['/kak-zakazat-iz-kitaya', 'Как заказать'], ['/vykup-tovarov', 'Выкуп по ссылке'], ['/poizon', 'Подборка Poizon'], ['/taobao', 'Маркетплейсы'], ['/blog', 'Блог'], ['/1688', '1688'], ['/pinduoduo', 'Pinduoduo'], ['/tmall', 'Tmall']]],
  ['Доставка', [['/#calculator', 'Калькулятор'], ['/tarify', 'Тарифы'], ['/garantii', 'Гарантии'], ['/vozvrat', 'Возврат'], ['/aviadostavka', 'Авиадоставка']]],
  ['TaoPost', [['/o-kompanii', 'О компании'], ['/business', 'Для бизнеса'], ['/kontakty', 'Контакты'], ['/faq', 'Частые вопросы'], ['/kargo-dostavka', 'Карго доставка'], ['/sbornye-gruzy', 'Сборные грузы'], ['/markirovka-chestnyj-znak', 'Маркировка']]],
  ['Клиентам', [['/prilozhenie', 'Приложение'], ['/oferta', 'Оферта'], ['/privacy', 'Конфиденциальность'], ['/oferta-vykup', 'Оферта на выкуп'], ['/terms', 'Соглашение']]],
];

export default function A7Footer({ localCalculator = false, hideCargo = false }: { localCalculator?: boolean; hideCargo?: boolean }) {
  return (
    <footer id="contacts">
      <div className="wrap">
        <div className="footgrid">
          <div>
            <a href="/" className="logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/a7/brand-a4a7ad61d7f0.svg" alt="TaoPost" />
            </a>
            <p>Покупки в Китае<br />с доставкой {IS_BY ? 'в Минск' : 'в Россию'}</p>
          </div>
          {COLS.map(([title, links]) => (
            <div key={title}>
              <b>{title}</b>
              {title === 'Доставка' && (
                <a href={IS_BY ? BY_APP : 'https://app.taopost.ru/?src=site'} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"footer_track"}'>Отследить посылку</a>
              )}
              {title === 'Клиентам' && <FooterLogin />}
              {links.filter(([href]) => !hideCargo || href !== '/kargo-dostavka').map(([href, label]) => <a key={href} href={localCalculator && href === '/#calculator' ? '#calculator' : href}>{label}</a>)}
            </div>
          ))}
        </div>
        <div className="footbottom flex spread">
          <span>TaoPost</span>
          <a className="textlink" href="/kontakty">Контакты <INext /></a>
        </div>
      </div>
    </footer>
  );
}
