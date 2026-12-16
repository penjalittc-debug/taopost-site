import s from './Steps.module.css';

/** Шаги на зелёном фоне: крупная цифра и одна фраза. Общий блок главной и внутренних страниц. */
export default function Steps({ id, title, lede, steps, anchors, children }: {
  id?: string; title: React.ReactNode; lede?: string; steps: { title: string; text?: string }[]; anchors?: boolean; children?: React.ReactNode;
}) {
  return (
    <section id={id} className={s.root}>
      <div className={s.panel}>
        <div className={s.inner}>
          <h2>{title}</h2>
          {lede && <p className={s.lede}>{lede}</p>}
          <ol className={steps.length === 4 ? s.four : steps.length === 5 ? s.five : undefined}>
            {steps.map((x, i) => (
              <li key={x.title} id={anchors ? `step-${i + 1}` : undefined}>
                <b>{i + 1}</b>
                <div><h3>{x.title}</h3>{x.text && <p>{x.text}</p>}</div>
              </li>
            ))}
          </ol>
          {children}
        </div>
      </div>
    </section>
  );
}
