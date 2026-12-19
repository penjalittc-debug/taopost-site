'use client';
import { createContext, useContext, useState, type ReactNode } from 'react';

// Сценарий главной A7: «Куплю сам» (self) или «Нужен выкуп» (help). Как setFlow() в source/service.js,
// переключатель в «Как заказать» и в калькуляторе меняет весь экран: шаги, расчёт, кнопки склада, финал.
type Flow = 'self' | 'help';
const Ctx = createContext<{ flow: Flow; setFlow: (f: Flow) => void }>({ flow: 'self', setFlow: () => {} });
export const useFlow = () => useContext(Ctx);

export function HomeFlowProvider({ children }: { children: ReactNode }) {
  const [flow, setFlow] = useState<Flow>('self');
  return <Ctx.Provider value={{ flow, setFlow }}>{children}</Ctx.Provider>;
}

/** hidden для элементов другого сценария (data-self / data-help в макете): элемент остаётся в разметке. */
export const useOtherFlow = (flow: Flow) => useFlow().flow !== flow;
