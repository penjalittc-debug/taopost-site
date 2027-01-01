import { ByPage, byMeta } from '@/components/by/blocks';
import { RU_ORIGIN } from '@/lib/by';
import { INext, IUp } from '@/components/a7/icons';

export const metadata = byMeta('/dokumenty', 'Документы и реквизиты TaoPost', 'Оферты, политика конфиденциальности и реквизиты компании TaoPost.');

const DOCS: [string, string][] = [
  ['/oferta', 'Оферта на доставку'],
  ['/oferta-vykup', 'Оферта на выкуп'],
  ['/vozvrat', 'Возврат и повреждения'],
  ['/privacy', 'Политика конфиденциальности'],
  ['/terms', 'Пользовательское соглашение'],
];

export default function Page() {
  return (
    <ByPage path="/dokumenty" crumb="Документы" title="Документы" lede="Документы опубликованы на основном сайте taopost.ru." cta={false}>
      <section className="wrap block byRoute">
        <div>
          <h2>Условия работы</h2>
          {DOCS.map(([href, t]) => <div className="tier" key={href}><a className="textlink" href={`${RU_ORIGIN}${href}`}>{t} <INext /></a></div>)}
        </div>
        <div>
          <h2>Реквизиты</h2>
          <p>Guangzhou Yashiming Import &amp; Export Co., Ltd.<br /><span lang="zh">广州亚世名进出口有限公司</span><br />Регистрационный код 91440100MAEGJX2C1Y</p>
          <a className="textlink" href="/certificate.jpg" target="_blank" rel="noopener noreferrer">Бизнес-лицензия КНР <IUp /></a>
        </div>
      </section>
    </ByPage>
  );
}
