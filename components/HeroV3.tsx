'use client';
import { RETAIL_BASE_RUB } from '@/lib/retailTariff';
import { Calculator as CalcIcon, Phone, PiggyBank, ShoppingBag, Truck, Wallet } from 'lucide-react';
import AppBadges from './AppBadges';
import Snow from './winter/Snow';
import { SnowCap, SnowDrift, SnowForest } from './winter/Decor';

// Первый экран (владелец 16.12.2026): в опросе писали «ничего не понял». Одна мысль —
// «помогаем покупать в Китае» — и три вещи, которые берём на себя: экономия, оплата,
// доставка вместе со СДЭК. Подробности ниже и на своих страницах; опт — на /business.
const HELP = [
  { Icon: PiggyBank, title: 'Помогаем сэкономить', text: 'Вы покупаете по ценам китайских магазинов, без перекупщиков.' },
  { Icon: Wallet, title: 'Оплачиваем заказ за вас', text: 'Вы платите нам в рублях, мы продавцу — в юанях.' },
  { Icon: Truck, title: 'Доставляем вместе со СДЭК', text: 'Везём из Китая в Россию, дальше СДЭК — до вашего города.' },
];

const SHOPS = [
  { name: 'Taobao', href: '/taobao' },
  { name: 'Poizon', href: '/poizon' },
  { name: 'Pinduoduo', href: '/pinduoduo' },
  { name: '1688', href: '/1688' },
  { name: 'Tmall', href: '/tmall' },
];

const PHONE_NUMBER = '+7 977 696-77-78';
const PHONE_HREF = 'tel:+79776967778';

export default function HeroV3() {
  return (
    <section className="hero3">
      <div className="hero3__mesh hero3__mesh--green" />
      <div className="hero3__mesh hero3__mesh--coral" />
      <div className="hero3__grid" />
      <SnowForest />
      <SnowDrift />
      <Snow />

      <div className="hero3__container">
        <div className="hero3__layout">
          <div className="hero3__copy">
            <div className="hero3__intro">
              <span className="hero3__pill">
                <span className="hero3__pillDot" />
                TaoPost · с 2019 года, 200 000+ посылок
              </span>

              <h1 className="hero3__title">
                Помогаем покупать <span className="hero3__titleAccent">в&nbsp;Китае</span>
              </h1>

              <p className="hero3__lede">
                Пришлите ссылку на товар — купим его и доставим в ваш город.
                Искать, как оплатить и чем привезти, не придётся.
              </p>

              <div className="hero3__ctas">
                <a
                  href="https://app.taopost.ru/?src=site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero3__btn hero3__btn--primary"
                  data-ym-goal="cabinet_click"
                  data-ym-params='{"place":"hero"}'
                >
                  <ShoppingBag size={18} strokeWidth={2.5} />
                  Заказать товар
                </a>
                <a
                  href="#calculator"
                  className="hero3__btn hero3__btn--ghost"
                  data-ym-goal="scroll_to_calculator"
                  data-ym-params='{"place":"hero2"}'
                >
                  <CalcIcon size={18} strokeWidth={2.5} />
                  Рассчитать стоимость
                </a>
              </div>
            </div>

            <div className="hero3__facts">
              <div className="hero3__trust">
                <a
                  href={PHONE_HREF}
                  className="hero3__trustItem hero3__trustItem--link"
                  data-ym-goal="phone_click"
                  data-ym-params='{"place":"hero"}'
                >
                  <Phone size={16} strokeWidth={2.5} />
                  {PHONE_NUMBER}
                </a>
              </div>

              {/* 20.11.2026: приложения на первом экране — владелец: «люди должны сразу видеть». */}
              <div className="hero3__apps">
                <AppBadges place="hero" theme="light" />
              </div>
            </div>
          </div>

          <div className="hero3__visual">
            <div className="hero3__tile hero3__how">
              <SnowCap variant={0} />
              <ul className="hero3__steps">
                {HELP.map(({ Icon, title, text }) => (
                  <li key={title} className="hero3__step">
                    <span className="hero3__stepNum"><Icon size={24} strokeWidth={2.2} /></span>
                    <div>
                      <b>{title}</b>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <p className="hero3__sum">
              Доставка из Китая — {RETAIL_BASE_RUB} ₽ за кг, комиссия за покупку — 10 %, минимум 500 ₽.
            </p>
          </div>
        </div>

        <nav id="marketplaces" className="hero3__shops" aria-label="Где покупаем">
          <span>Покупаем здесь:</span>
          {SHOPS.map((s) => <a key={s.href} href={s.href}>{s.name}</a>)}
        </nav>
      </div>

      <style jsx>{`
        .hero3 {
          position: relative;
          min-height: 100vh;
          padding: 120px 24px 60px;
          overflow: hidden;
          background: #fff;
          isolation: isolate;
        }
        .hero3__mesh {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          pointer-events: none;
          z-index: -1;
          opacity: 0.65;
        }
        .hero3__mesh--green {
          top: -180px; right: -120px;
          width: 620px; height: 620px;
          background: radial-gradient(circle, rgba(0, 92, 67,0.35), transparent 65%);
        }
        .hero3__mesh--coral {
          bottom: -200px; left: -140px;
          width: 620px; height: 620px;
          background: radial-gradient(circle, rgba(255, 90, 71,0.30), transparent 65%);
        }
        .hero3__grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(10,15,28,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(10,15,28,0.035) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse at center, black 45%, transparent 75%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 45%, transparent 75%);
          z-index: -1;
          pointer-events: none;
        }

        .hero3__container {
          max-width: 1440px; margin: 0 auto; width: 100%;
          position: relative;
        }
        .hero3__layout {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 64px;
          align-items: center;
        }

        .hero3__pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          color: #004232;
          background: rgba(0, 92, 67,0.08);
          border: 1px solid rgba(0, 92, 67,0.18);
          margin-bottom: 24px;
          backdrop-filter: blur(8px);
        }
        .hero3__pillDot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #005C43;
          box-shadow: 0 0 0 4px rgba(0, 92, 67,0.18);
        }
        .hero3__title {
          font-size: clamp(40px, 5.6vw, 76px);
          font-weight: 700;
          line-height: 1.08;
          letter-spacing: -2px;
          color: #0A0F1C;
          margin: 0 0 22px;
        }
        .hero3__titleAccent {
          background: #005C43;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hero3__lede {
          font-size: 18px;
          line-height: 1.55;
          color: #4B5563;
          max-width: 540px;
          margin: 0 0 28px;
        }

        .hero3__ctas {
          display: flex; gap: 12px; flex-wrap: wrap;
          margin-bottom: 28px;
        }
        .hero3__btn {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 16px 28px;
          border-radius: 14px;
          font-size: 16px;
          font-weight: 700;
          text-decoration: none;
          transition: transform .2s ease, box-shadow .2s ease, background .2s ease, color .2s ease;
          will-change: transform;
        }
        .hero3__btn--primary {
          background: #FF5A47;
          color: #fff;
          box-shadow: 0 12px 30px -10px rgba(255, 90, 71,0.55), inset 0 -2px 0 rgba(0,0,0,0.12);
        }
        .hero3__btn--primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 18px 38px -10px rgba(255, 90, 71,0.65), inset 0 -2px 0 rgba(0,0,0,0.12);
        }
        .hero3__btn--ghost {
          background: #fff;
          color: #0A0F1C;
          border: 1.5px solid #E5E7EB;
        }
        .hero3__btn--ghost:hover {
          border-color: #005C43;
          color: #005C43;
          transform: translateY(-2px);
        }
        .hero3__apps { margin-top: 18px; }
        .hero3__trust {
          display: flex; gap: 22px; flex-wrap: wrap;
        }
        .hero3__trustItem {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 13.5px; color: #4B5563; font-weight: 500;
        }
        .hero3__trustItem :global(svg) { color: #005C43; }
        .hero3__trustItem--link {
          color: #0A0F1C; font-weight: 700; text-decoration: none;
          transition: color .15s ease;
        }
        .hero3__trustItem--link:hover { color: #005C43; }

        .hero3__tile {
          position: relative; background: #fff; border: 1.5px solid #E5E7EB; border-radius: 22px;
          box-shadow: 0 1px 2px rgba(10,15,28,0.04), 0 24px 60px -24px rgba(10,15,28,0.14);
        }
        .hero3__how { padding: 32px 30px; }
        .hero3__steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 26px; }
        .hero3__step { display: flex; gap: 16px; align-items: flex-start; }
        .hero3__stepNum {
          flex: none; width: 50px; height: 50px; border-radius: 15px;
          display: flex; align-items: center; justify-content: center;
          background: #E3F1EC; color: #005C43;
        }
        .hero3__step b { display: block; font-size: 20px; font-weight: 700; line-height: 1.25; letter-spacing: -0.3px; color: #0A0F1C; }
        .hero3__step p { margin: 4px 0 0; font-size: 15.5px; line-height: 1.45; color: #4B5563; }
        .hero3__sum { margin: 14px 4px 0; font-size: 14px; line-height: 1.45; color: #374151; }

        .hero3__shops {
          margin-top: 56px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 10px;
          position: relative; scroll-margin-top: 90px;
        }
        .hero3__shops span { font-size: 15px; font-weight: 600; color: #374151; margin-right: 4px; }
        .hero3__shops a {
          padding: 10px 18px; border-radius: 999px; background: #fff; border: 1.5px solid #E5E7EB;
          font-size: 15px; font-weight: 700; color: #0A0F1C; text-decoration: none;
        }
        .hero3__shops a:hover { border-color: #005C43; color: #005C43; }

        @media (max-width: 960px) {
          .hero3 { padding: 96px 20px 40px; min-height: auto; }
          /* Телефон: что это → кнопка → как работает → цены → доверие и приложения. */
          .hero3__layout { display: flex; flex-direction: column; align-items: stretch; gap: 30px; }
          .hero3__copy { display: contents; }
          .hero3__intro { order: 1; }
          .hero3__visual { order: 2; }
          .hero3__facts { order: 3; }
          .hero3__ctas { margin-bottom: 0; }
        }
        @media (max-width: 560px) {
          .hero3__pill { margin-bottom: 16px; }
          .hero3__title { margin-bottom: 14px; letter-spacing: -1px; }
          .hero3__lede { font-size: 17px; margin-bottom: 20px; }
          .hero3__how { padding: 24px 18px; }
          .hero3__steps { gap: 20px; }
          .hero3__step b { font-size: 18px; }
          .hero3__shops { margin-top: 32px; gap: 8px; }
          .hero3__shops span { width: 100%; text-align: center; margin: 0; }
          .hero3__shops a { padding: 9px 15px; }
          .hero3__ctas { flex-direction: column; }
          .hero3__btn { justify-content: center; }
        }
      `}</style>
    </section>
  );
}
