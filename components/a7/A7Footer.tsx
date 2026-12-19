/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете и прежней шапке сайта */
import Image from 'next/image';
import AppBadges from '../AppBadges';
import { INext } from './icons';

// Подвал A7 Ready (source/index.html → footer): надпись, четыре колонки, нижняя строка.
// В колонках — все ссылки прежнего подвала и шапки, чтобы внутренние ссылки страниц не пропали.
// Контакты, склад, лицензия и реквизиты прежнего подвала — отдельной строкой в стиле A7 (footinfo).
const COLS: [string, [string, string][]][] = [
  ['Покупки', [['/kak-zakazat-iz-kitaya', 'Как заказать'], ['/vykup-tovarov', 'Выкуп по ссылке'], ['/poizon', 'Подборка Poizon'], ['/taobao', 'Taobao'], ['/1688', '1688'], ['/pinduoduo', 'Pinduoduo'], ['/tmall', 'Tmall'], ['/blog', 'Блог']]],
  ['Доставка', [['/#calculator', 'Калькулятор'], ['/tarify', 'Тарифы'], ['/aviadostavka', 'Авиадоставка'], ['/garantii', 'Гарантии'], ['/vozvrat', 'Возврат']]],
  ['TaoPost', [['/o-kompanii', 'О компании'], ['/business', 'Для бизнеса'], ['/kargo-dostavka', 'Карго доставка'], ['/sbornye-gruzy', 'Сборные грузы'], ['/markirovka-chestnyj-znak', 'Маркировка «Честный знак»'], ['/kontakty', 'Контакты'], ['/faq', 'Частые вопросы']]],
  ['Клиентам', [['/prilozhenie', 'Приложение'], ['/oferta', 'Оферта на доставку'], ['/oferta-vykup', 'Оферта на выкуп'], ['/terms', 'Пользовательское соглашение'], ['/privacy', 'Конфиденциальность']]],
];

export default function A7Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contacts">
      <div className="wrap">
        <div className="footgrid">
          <div>
            <a href="/" className="logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/a7/brand-a4a7ad61d7f0.svg" alt="TaoPost" />
            </a>
            <p>Покупки в Китае<br />с доставкой в Россию</p>
          </div>
          {COLS.map(([title, links]) => (
            <div key={title}>
              <b>{title}</b>
              {title === 'Доставка' && (
                <a href="https://app.taopost.ru/?src=site" target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"footer_track"}'>Отследить посылку</a>
              )}
              {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
              {title === 'Клиентам' && (
                <a href="https://app.taopost.ru/?src=site" target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"footer"}'>Личный кабинет</a>
              )}
            </div>
          ))}
        </div>

        <div className="footinfo">
          <div>
            <b>Контакты</b>
            <a href="tel:+79776967778" data-ym-goal="phone_click" data-ym-params='{"place":"footer"}'>+7 977 696-77-78</a>
            <a href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"footer_contacts"}'>Telegram: @Taopostchat_official</a>
            <a href="https://t.me/Taopostchat_official" target="_blank" rel="noopener noreferrer" data-ym-goal="channel_click" data-ym-params='{"place":"footer"}'>Чат TaoPost в Telegram</a>
            <a href="mailto:support@taopost.ru">support@taopost.ru</a>
            <small>Email — сотрудничество, обращения и жалобы</small>
          </div>
          <div>
            <b>Склад в Китае · Карго 778</b>
            <small>Офис TaoPost · Гуанчжоу / Фошань</small>
            {/* Адрес совпадает с приложением (src/lib/warehouse.ts в app.taopost.ru) символ в символ. */}
            <a href="https://maps.google.com/?q=广东省佛山市南海区里水镇白塔村工业大道36号" target="_blank" rel="noopener noreferrer">
              广东省佛山南海区里水镇白塔村工业大道36号前排一楼 阿里
            </a>
            <a href="tel:+8618520707778">Телефон офиса и приёмки (Китай): +86 185 2070 7778</a>
          </div>
          <div>
            <b>Мобильное приложение</b>
            <AppBadges place="footer" theme="light" />
          </div>
          <div className="footcert">
            <b>Лицензия</b>
            <a href="/certificate.jpg" target="_blank" rel="noopener noreferrer" aria-label="Бизнес-лицензия КНР — открыть в полном размере">
              <Image src="/certificate.jpg" alt="营业执照 — Бизнес-лицензия КНР компании TaoPost" width={1200} height={883} sizes="160px" />
            </a>
            <small>营业执照 · Бизнес-лицензия КНР</small>
          </div>
        </div>
        <p className="footreqs">
          Реквизиты. Выкуп и доставка: Guangzhou Yashiming Import &amp; Export Co., Ltd. (广州亚世名进出口有限公司),
          рег. код КНР 91440100MAEGJX2C1Y. Гуанчжоу, район Ливань, ул. Чжаньцянь, 90.
        </p>

        <div className="footbottom flex spread">
          <span>© {year} TaoPost</span>
          <a className="textlink" href="/kontakty">Контакты <INext /></a>
        </div>
      </div>
    </footer>
  );
}
