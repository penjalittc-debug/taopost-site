import { ByPage, byMeta } from '@/components/by/blocks';
import { BY_APP, MINSK_PICKUP_TEXT, TELEGRAM } from '@/lib/by';
import { IUp } from '@/components/a7/icons';

export const metadata = byMeta('/kontakty', 'Контакты TaoPost для клиентов из Беларуси',
  'Чат в Telegram, телефон и почта TaoPost. Помощь с заказом из Китая и доставкой в Минск.');

export default function Page() {
  return (
    <ByPage path="/kontakty" crumb="Контакты" title="Контакты" lede="Быстрее всего отвечаем в Telegram." cta={false}>
      <section className="wrap sub public journal byContacts">
        <div className="jWays">
          <a className="jWay" href={TELEGRAM} target="_blank" rel="noopener noreferrer" data-ym-goal="telegram_click" data-ym-params='{"place":"by_kontakty"}'><span className="object o-mail" aria-hidden="true" /><span>Поддержка в Telegram</span><b>@Taopostchat_official</b><small>Каждый день с 9:00 до 22:00 по Минску и Москве</small><IUp /></a>
          <a className="jWay" href="tel:+79776967778" data-ym-goal="phone_click"><span className="object o-phone" aria-hidden="true" /><span>Телефон в России</span><b>+7 977 696-77-78</b><small>Пн–пт с 10:00 до 19:00</small><IUp /></a>
          <a className="jWay" href="mailto:support@taopost.ru" data-ym-goal="email_click"><span className="object o-book" aria-hidden="true" /><span>Электронная почта</span><b>support@taopost.ru</b><small>Официальные обращения</small><IUp /></a>
        </div>
        <div className="jSplit">
          <div className="jDark"><h2>Уже есть заказ?</h2><p>Откройте кабинет: там статус посылки и чат с менеджером.</p><a className="btn" href={BY_APP} target="_blank" rel="noopener noreferrer" data-ym-goal="cabinet_click" data-ym-params='{"place":"by_kontakty"}'>Открыть кабинет <IUp /></a><span className="object o-help" aria-hidden="true" /></div>
          <div className="jInfo"><h2>Получение в Минске</h2><p>{MINSK_PICKUP_TEXT}</p></div>
        </div>
      </section>
    </ByPage>
  );
}
