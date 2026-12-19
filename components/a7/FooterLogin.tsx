'use client';
import { openA7Modal } from './A7Modal';

// «Личный кабинет» в подвале — как в макете: кнопка открывает окно входа.
export default function FooterLogin() {
  return <button className="plain" type="button" onClick={() => openA7Modal('login', 'footer')}>Личный кабинет</button>;
}
