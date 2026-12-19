import { INext } from './a7/icons';

export type CtaAction = {
  label: React.ReactNode;
  href: string;
  variant?: 'primary' | 'ghost';
  ymGoal?: string;
  ymParams?: string;
  external?: boolean;
};

type Props = { title: string; lede: React.ReactNode; actions: CtaAction[] };

// Последний призыв страницы — финальный блок A7 Ready (section.forest → .end): коробка, заголовок, кнопка.
export default function PageCta({ title, lede, actions }: Props) {
  return (
    <section className="forest">
      <div className="wrap end flex spread">
        <span className="object o-box" aria-hidden="true" />
        <div><h2>{title}</h2><p>{lede}</p></div>
        <div className="flex compact endActions7">
          {actions.map((a, i) => (
            <a key={i} href={a.href} className={a.variant === 'ghost' ? 'btn line' : 'btn white'}
              {...(a.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(a.ymGoal ? { 'data-ym-goal': a.ymGoal } : {})}
              {...(a.ymParams ? { 'data-ym-params': a.ymParams } : {})}>
              {a.label}{a.variant !== 'ghost' && typeof a.label === 'string' && !a.label.includes('→') && <> <INext /></>}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
