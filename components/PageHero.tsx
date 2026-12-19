/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете и прежней шапке сайта */
import { IBack } from './a7/icons';

export type HeroFact = { value: string; label: string };
export type HeroAction = { label: React.ReactNode; href: string; ghost?: boolean; external?: boolean; ymGoal?: string; ymParams?: string };
type Props = {
  currentCrumb: string;
  /** Промежуточный раздел: Главная › parent › currentCrumb */
  parent?: { label: string; href: string };
  title: React.ReactNode;
  lede?: React.ReactNode;
  facts?: HeroFact[];
  actions?: HeroAction[];
  /** Прежняя картинка шапки; в A7 у внутренних страниц её нет. */
  image?: string;
};

// Шапка внутренних страниц без отдельного экрана в макете (города, статьи-разделы) — в оформлении
// публичных экранов A7 Ready: строка «назад» и крошки (.subnav), H1, пояснение (.lead), факты (.facts), кнопки.
export default function PageHero({ currentCrumb, parent, title, lede, facts, actions }: Props) {
  return (
    <div className="wrap sub public pageHero7">
      <div className="subnav">
        <a href={parent?.href ?? '/'} className="crumb"><IBack /> {parent ? parent.label : 'На главную'}</a>
        <nav aria-label="breadcrumb" className="crumbs7">
          <a href="/">Главная</a><span aria-hidden="true">›</span>
          {parent && <><a href={parent.href}>{parent.label}</a><span aria-hidden="true">›</span></>}
          <span>{currentCrumb}</span>
        </nav>
      </div>
      <h1 tabIndex={-1}>{title}</h1>
      {lede && <p className="lead">{lede}</p>}
      {facts && (
        <div className="facts">
          {facts.map((f) => <div key={f.label}><b>{f.value}</b><p>{f.label}</p></div>)}
        </div>
      )}
      {actions && (
        <div className="actions">
          {actions.map((a) => (
            <a key={a.href} href={a.href} className={a.ghost ? 'btn line' : 'btn'}
              {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              data-ym-goal={a.ymGoal} data-ym-params={a.ymParams}>{a.label}</a>
          ))}
        </div>
      )}
    </div>
  );
}
