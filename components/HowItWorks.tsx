'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import s from './HowItWorks.module.css';

type Step = { title: string; text: string; img: string; chip: string };

// Владелец 16.12.2026: шаги сменяются сами на одном экране, чтобы не листать страницу.
// Факты наши: счёт за авто приходит через 7 дней после выезда, гарантия сохранности — по желанию.
const FLOWS: { id: string; label: string; steps: Step[] }[] = [
  {
    id: 'self', label: 'Покупаю сам', steps: [
      { title: 'Зарегистрируйтесь в TaoPost', text: 'Сразу получите личный код и адрес нашего склада в Китае. Туда продавцы будут отправлять ваши покупки.', img: '/goods/tobi-hello.webp', chip: 'Ваш адрес в Китае' },
      { title: 'Купите товар на площадке', text: 'Taobao, Poizon, 1688 или любая другая. В адресе доставки укажите склад TaoPost и свой код.', img: '/goods/jordan.webp', chip: 'Доставка на склад TaoPost' },
      { title: 'Добавьте трек-номер', text: 'Продавец отправил заказ и дал трек? Внесите его в приложении, и склад сразу узнает вашу посылку.', img: '/goods/tobi-explain.webp', chip: 'Трек-номер добавлен' },
      { title: 'Мы примем посылку', text: 'Взвесим, сфотографируем и положим на хранение. Покупки из разных магазинов соберём в одну отправку.', img: '/warehouse/photo-2.jpg', chip: 'Принято на складе' },
      { title: 'Оформите доставку', text: 'Выберите посылки и адрес в России. Упаковка уже в цене, гарантию сохранности можно добавить. Счёт за авто придёт, когда груз будет в пути.', img: '/goods/tobi-success.webp', chip: 'Сначала везём, потом счёт' },
      { title: 'Заберите заказ', text: 'Авто едет 20–25 дней. Получите посылку в пункте СДЭК в своём городе или самовывозом в Москве.', img: '/goods/tobi-win.webp', chip: 'Посылка приехала' },
    ],
  },
  {
    id: 'buyout', label: 'Купите за меня', steps: [
      { title: 'Вставьте ссылку на товар', text: 'Скопируйте её на площадке и вставьте в приложении TaoPost, в разделе «Помощь с выкупом».', img: '/goods/hoodie.webp', chip: 'Ссылка добавлена' },
      { title: 'Оплатите в рублях', text: 'Проверим цену и выставим счёт: товар и комиссия. Продавцу заплатим сами.', img: '/goods/tobi-success.webp', chip: 'Китайская карта не нужна' },
      { title: 'Мы купим и привезём', text: 'Примем товар на своём складе в Китае и отправим в Россию. Авто едет 20–25 дней.', img: '/warehouse/photo-4.jpg', chip: 'Груз в пути' },
      { title: 'Заберите заказ', text: 'В пункте СДЭК в своём городе или самовывозом в Москве.', img: '/goods/tobi-win.webp', chip: 'Посылка приехала' },
    ],
  },
];

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);
  const touchX = useRef(0);
  const [flow, setFlow] = useState(0);
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true); // выключается, как только человек листает сам
  const [visible, setVisible] = useState(false);
  const { steps } = FLOWS[flow];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false);
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = (n: number) => { setAuto(false); setI((n + steps.length) % steps.length); };
  const pick = (n: number) => { setFlow(n); setI(0); };

  return (
    <section id="how" ref={root} className={s.root}>
      <div className={s.inner}>
        <div className={s.top}>
          <h2>Как сделать заказ</h2>
          <div className={s.tabs} role="group" aria-label="Способ покупки">
            {FLOWS.map((f, n) => (
              <button key={f.id} type="button" aria-pressed={n === flow} onClick={() => pick(n)}>{f.label}</button>
            ))}
          </div>
        </div>

        <div className={s.body} style={{ ['--n' as string]: steps.length }}>
          <ol className={s.nav}>
            {steps.map((x, n) => (
              <li key={x.title}>
                <button type="button" aria-current={n === i ? 'step' : undefined} aria-label={`Шаг ${n + 1}: ${x.title}`} onClick={() => go(n)}>
                  <span className={s.navText}><b>{n + 1}</b>{x.title}</span>
                  <span className={s.bar} data-done={n < i || (n === i && !auto)}>
                    {n === i && auto && (
                      <i
                        key={`${flow}-${i}`}
                        style={{ animationPlayState: visible ? 'running' : 'paused' }}
                        onAnimationEnd={() => setI((i + 1) % steps.length)}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div
            className={s.stage}
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const d = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(d) > 45) go(i + (d < 0 ? 1 : -1));
            }}
          >
            {steps.map((x, n) => (
              <div key={`${flow}-${x.title}`} className={s.slide} data-on={n === i} aria-hidden={n !== i}>
                <div className={s.copy}>
                  <span className={s.num}>{n + 1}</span>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
                <div className={s.pic} data-photo={x.img.startsWith('/warehouse')}>
                  <Image src={x.img} alt="" width={640} height={640} sizes="(max-width: 860px) 90vw, 400px" />
                  <span>{x.chip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={s.controls}>
          <button type="button" onClick={() => go(i - 1)} aria-label="Предыдущий шаг"><ArrowLeft size={22} /></button>
          <button type="button" onClick={() => setAuto(!auto)} aria-label={auto ? 'Остановить показ' : 'Включить показ'}>
            {auto ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button type="button" onClick={() => go(i + 1)} aria-label="Следующий шаг"><ArrowRight size={22} /></button>
        </div>
      </div>
    </section>
  );
}
