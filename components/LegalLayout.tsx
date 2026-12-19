/* eslint-disable @next/next/no-html-link-for-pages -- разметка A7 Ready: обычные ссылки, как в макете и прежней шапке сайта */
import Header from './Header';
import Footer from './Footer';
import { IBack } from './a7/icons';

type Props = {
  pill?: string;
  title: string;
  date?: string;
  wide?: boolean;
  /** Экран A7 над документом (например, «Возврат и претензии» на /vozvrat). Тогда заголовок документа — подпись, H1 даёт экран. */
  top?: React.ReactNode;
  children: React.ReactNode;
};

// Юридические страницы (/privacy, /terms, /oferta, /oferta-vykup, /prilozhenie) в оформлении A7 Ready:
// шапка и подвал макета, текст — в колонке статьи (#storyBody). Условия договоров и согласий не менялись.
export default function LegalLayout({ pill = 'Документ', title, date, top, children }: Props) {
  if (top) {
    return (
      <div className="innerpage">
        <Header />
        {top}
        <div className="wrap legal7 a7more" id="politika">
          <div className="pubKicker">{title}{date ? ` · ${date}` : ''}</div>
          <article id="storyBody">{children}</article>
        </div>
        <Footer />
      </div>
    );
  }
  return (
    <div className="innerpage">
      <Header />
      <main className="wrap sub public journal" id="screen-document">
        <div className="subnav">
          <a href="/" className="crumb"><IBack /> На главную</a>
          <div>
            <a href="/oferta">Оферта</a>
            <a href="/oferta-vykup">Оферта на выкуп</a>
            <a href="/privacy">Конфиденциальность</a>
            <a href="/vozvrat">Возврат</a>
          </div>
        </div>
        <div className="legal7">
          <div className="pubKicker">{pill}</div>
          <h1 tabIndex={-1}>{title}</h1>
          {date && <p className="lead">{date}</p>}
          <article id="storyBody">{children}</article>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="legalPart">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
