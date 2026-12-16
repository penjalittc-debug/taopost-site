'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Send, Menu, X, User } from 'lucide-react';
import { Garland } from './winter/Decor';

// Опт и карго — только внутри «Для бизнеса» (владелец 16.12.2026): в общем меню они путали покупателей.
const NAV_LINKS = [
  { label: 'Как заказать', href: '/kak-zakazat-iz-kitaya' },
  { label: 'Тарифы', href: '/tarify' },
  { label: 'Гарантии', href: '/garantii' },
  { label: 'О компании', href: '/o-kompanii' },
  { label: 'Блог', href: '/blog' },
  { label: 'Контакты', href: '/kontakty' },
  { label: 'Для бизнеса', href: '/business' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`hdr${scrolled ? ' hdr--scrolled' : ''}`}>
      <div className="hdr__inner">
        {/* Стили строкой: styled-jsx не доходит до <Link>, и логотип вставал над названием. */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <Image src="/logo.png" alt="TaoPost" width={40} height={40} style={{ objectFit: 'contain', flexShrink: 0 }} priority />
          <span className="hdr__brand">
            Tao<span className="hdr__brandAccent">Post</span>
          </span>
        </Link>

        <nav className="hdr__nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hdr__navLink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hdr__actions">
          <a
            href="https://app.taopost.ru/?src=site"
            target="_blank"
            rel="noopener noreferrer"
            className="hdr__login"
            data-ym-goal="cabinet_click"
            data-ym-params='{"place":"header"}'
          >
            <User size={14} strokeWidth={2.5} />
            Личный кабинет
          </a>

          <a
            href="https://t.me/Taopostchat_official"
            target="_blank"
            rel="noopener noreferrer"
            className="hdr__cta"
            data-ym-goal="telegram_click"
            data-ym-params='{"place":"header"}'
          >
            <Send size={14} strokeWidth={2.5} />
            Написать нам
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="hdr__burger"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {menuOpen
              ? <X size={22} strokeWidth={2.3} />
              : <Menu size={22} strokeWidth={2.3} />}
          </button>
        </div>
      </div>

      {!menuOpen && <Garland />}

      {menuOpen && (
        <div className="hdr__mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="hdr__mobileLink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://app.taopost.ru/?src=site"
            target="_blank"
            rel="noopener noreferrer"
            className="tp-btn tp-btn--ghost hdr__mobileLogin"
            onClick={() => setMenuOpen(false)}
            data-ym-goal="cabinet_click"
            data-ym-params='{"place":"header_mobile"}'
          >
            <User size={16} strokeWidth={2.5} />
            Личный кабинет
          </a>
          <a
            href="https://t.me/Taopostchat_official"
            target="_blank"
            rel="noopener noreferrer"
            className="tp-btn tp-btn--primary hdr__mobileCta"
            onClick={() => setMenuOpen(false)}
            data-ym-goal="telegram_click"
            data-ym-params='{"place":"header_mobile"}'
          >
            <Send size={16} strokeWidth={2.5} />
            Написать в Telegram
          </a>
        </div>
      )}

      <style jsx>{`
        .hdr {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid transparent;
          transition: background .2s ease, border-color .2s ease, box-shadow .2s ease;
        }
        .hdr--scrolled {
          background: rgba(255,255,255,0.96);
          border-bottom-color: rgba(10,15,28,0.06);
          box-shadow: 0 4px 24px -8px rgba(10,15,28,0.05);
        }

        .hdr__inner {
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 24px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .hdr__brand {
          font-weight: 700;
          font-size: 24px;
          color: var(--ink);
          letter-spacing: -0.6px;
        }
        .hdr__brandAccent {
          background: var(--green);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hdr__nav {
          display: flex;
          gap: 2px;
          align-items: center;
        }
        .hdr__navLink {
          padding: 8px 14px;
          font-size: 14px;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
          border-radius: 10px;
          transition: color .15s, background .15s;
        }
        .hdr__navLink:hover {
          color: var(--green-dark);
          background: rgba(0, 92, 67,0.08);
        }

        .hdr__actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .hdr__login {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 10px 18px;
          background: #fff;
          color: var(--ink);
          font-weight: 600;
          font-size: 14px;
          border-radius: 12px;
          text-decoration: none;
          border: 1.5px solid #E5E7EB;
          transition: border-color .15s, color .15s, background .15s, transform .15s;
          white-space: nowrap;
        }
        .hdr__login:hover {
          border-color: var(--green);
          color: var(--green-dark);
          background: rgba(0, 92, 67,0.06);
          transform: translateY(-1px);
        }
        .hdr__cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          background: var(--coral);
          color: #fff;
          font-weight: 700;
          font-size: 14px;
          border-radius: 12px;
          text-decoration: none;
          box-shadow: 0 8px 22px -8px rgba(255, 90, 71,0.55), inset 0 -2px 0 rgba(0,0,0,0.12);
          transition: transform .15s, box-shadow .15s;
          white-space: nowrap;
        }
        .hdr__cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 12px 28px -8px rgba(255, 90, 71,0.65), inset 0 -2px 0 rgba(0,0,0,0.12);
        }

        .hdr__burger {
          display: none;
          width: 40px;
          height: 40px;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          border: 1.5px solid #E5E7EB;
          background: #fff;
          cursor: pointer;
          color: var(--ink);
        }

        .hdr__mobile {
          background: rgba(255,255,255,0.96);
          backdrop-filter: blur(12px);
          border-top: 1px solid rgba(10,15,28,0.06);
          padding: 16px 24px 24px;
          display: flex;
          flex-direction: column;
        }
        .hdr__mobileLink {
          display: block;
          padding: 14px 4px;
          font-size: 16px;
          font-weight: 600;
          color: var(--ink);
          text-decoration: none;
          border-bottom: 1px solid #F3F4F6;
        }
        .hdr__mobileLogin {
          margin-top: 18px;
          width: 100%;
        }
        .hdr__mobileCta {
          margin-top: 10px;
          width: 100%;
        }

        .hdr__navLink { white-space: nowrap; }
        /* Семь пунктов и две кнопки в строку не помещаются: меню уходит в «бургер», кнопки остаются. */
        @media (max-width: 1240px) {
          .hdr__nav { display: none; }
          .hdr__burger { display: inline-flex; }
        }
        @media (max-width: 900px) {
          .hdr__cta { display: none; }
          .hdr__login { display: none; }
        }
        @media (max-width: 480px) {
          .hdr__inner { padding: 0 16px; height: 64px; }
          .hdr__brand { font-size: 20px; }
        }
      `}</style>
    </header>
  );
}
