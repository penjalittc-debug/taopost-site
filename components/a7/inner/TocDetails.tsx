'use client';
import { useEffect, useRef, type ReactNode } from 'react';

// Оглавление статьи «В статье». На телефоне оно стоит над текстом и в раскрытом виде
// занимает больше экрана — читатель из поиска видел список разделов вместо ответа.
// Поэтому сервер отдаёт его свёрнутым, а на широком экране (оглавление сбоку) оно раскрывается само.
export default function TocDetails({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (ref.current && window.matchMedia('(min-width: 901px)').matches) ref.current.open = true;
  }, []);
  return <details ref={ref}>{children}</details>;
}
