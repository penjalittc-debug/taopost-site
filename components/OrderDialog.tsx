'use client';
import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import AppBadges from './AppBadges';
import { ORDER_EVENT, PICK_EVENT, type OrderPick } from '@/lib/showcase';
import s from './OrderDialog.module.css';

const APP = 'https://app.taopost.ru';

/**
 * «Заказать» на главной (владелец 16.12.2026): предлагаем скачать приложение
 * и зарегистрироваться. Раньше товар с витрины уводил к форме внизу страницы.
 * Форма осталась запасным путём — для тех, кто хочет, чтобы заказал менеджер.
 */
export default function OrderDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [pick, setPick] = useState<OrderPick | null>(null);

  useEffect(() => {
    const open = (e: Event) => {
      setPick((e as CustomEvent<OrderPick | null>).detail ?? null);
      ref.current?.showModal();
    };
    window.addEventListener(ORDER_EVENT, open);
    return () => window.removeEventListener(ORDER_EVENT, open);
  }, []);

  const close = () => ref.current?.close();
  const toManager = (e: React.MouseEvent) => {
    e.preventDefault();
    // На главной A7 формы заявки нет (макет 19.12.2026): ведём к форме в «Контактах» и переносим выбранный товар.
    if (!document.getElementById('zayavka')) {
      try { if (pick) sessionStorage.setItem('taopost.pick', pick.lead); } catch { /* приватный режим */ }
      window.location.href = '/kontakty#zayavka';
      return;
    }
    if (pick) window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: pick.lead }));
    close();
    // После закрытия: окно возвращает фокус на кнопку и сбивает переход по якорю.
    setTimeout(() => document.getElementById('zayavka')?.scrollIntoView({ behavior: 'smooth' }), 50);
  };

  return (
    <dialog ref={ref} className={s.dialog} aria-labelledby="order-title" onClick={(e) => { if (e.target === ref.current) close(); }}>
      <div className={s.body}>
        <button type="button" className={s.close} onClick={close} aria-label="Закрыть"><X size={20} /></button>
        {pick && <p className={s.pick}><b>{pick.name}</b><span>{pick.price}</span></p>}
        <h2 id="order-title">Заказать можно в&nbsp;приложении</h2>
        <p className={s.text}>
          Скачайте TaoPost и&nbsp;зарегистрируйтесь. Заказ оформляется в&nbsp;разделе «Помощь с&nbsp;выкупом».
        </p>
        <AppBadges place="order_dialog" theme="light" center />
        <a
          href={`${APP}/auth?mode=register&src=site`}
          target="_blank"
          rel="noopener noreferrer"
          className={`tp-btn tp-btn--primary ${s.register}`}
          data-ym-goal="cabinet_click"
          data-ym-params='{"place":"order_dialog"}'
        >
          Зарегистрироваться
        </a>
        <p className={s.more}>
          Уже есть аккаунт?{' '}
          <a href={`${APP}/services/buyout?src=site`} target="_blank" rel="noopener noreferrer">Оформить заказ</a>
        </p>
        <p className={s.more}>
          Нужна помощь? <a href="/kontakty#zayavka" onClick={toManager}>Оставить заявку менеджеру</a>
        </p>
      </div>
    </dialog>
  );
}
