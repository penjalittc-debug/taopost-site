import Link from 'next/link';
import Image from 'next/image';
import s from './PageHero.module.css';
import Snow from './winter/Snow';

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
  /** Картинка из public/goods: эмоция Тоби или товар */
  image?: string;
};

// Единая зелёная шапка всех страниц (владелец 16.12.2026, вариант «Зелёный»):
// крупный заголовок, одна фраза, цифры, кнопка и Тоби или товар справа.
export default function PageHero({ currentCrumb, parent, title, lede, facts, actions, image = 'tobi-success' }: Props) {
  const tobi = image.startsWith('tobi');
  return (
    <section className={s.hero}>
      <Snow density={0.6} />
      <div className={s.inner}>
        <div className={s.copy}>
          <nav aria-label="breadcrumb" className={s.crumbs}>
            <Link href="/">Главная</Link>
            <span aria-hidden="true">›</span>
            {parent && <><Link href={parent.href}>{parent.label}</Link><span aria-hidden="true">›</span></>}
            <span>{currentCrumb}</span>
          </nav>
          <h1 className={s.h1}>{title}</h1>
          {lede && <div className={s.lede}>{lede}</div>}
          {facts && (
            <ul className={s.facts}>
              {facts.map((f) => <li key={f.label}><b>{f.value}</b><span>{f.label}</span></li>)}
            </ul>
          )}
          {actions && (
            <div className={s.actions}>
              {actions.map((a) => (
                <a
                  key={a.href}
                  href={a.href}
                  className={a.ghost ? s.ghost : s.primary}
                  {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  data-ym-goal={a.ymGoal}
                  data-ym-params={a.ymParams}
                >
                  {a.label}
                </a>
              ))}
            </div>
          )}
        </div>
        <Image className={tobi ? s.tobi : s.good} src={`/goods/${image}.webp`} alt="" width={640} height={640} sizes="(max-width: 860px) 240px, 420px" priority />
      </div>
    </section>
  );
}
