// Карточки магазина из приложения для главной. Приложение на том же сервере,
// поэтому берём напрямую с 127.0.0.1 (как заявки в lib/leadNotify.ts).
// Не ответило или каталог пуст — null: главная покажет прежнее сравнение цен.
export type ShowcaseCard = { slug: string; title: string; brand: string; image: string; fromRub: number; exact: boolean };
export type ShowcaseGroup = { key: string; label: string; items: ShowcaseCard[] };
export type Showcase = { open: boolean; groups: ShowcaseGroup[] };

export async function getShowcase(): Promise<Showcase | null> {
  try {
    const r = await fetch(process.env.APP_SHOP_URL || 'http://127.0.0.1:3001/api/public/shop', {
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const d = (await r.json()) as Showcase;
    return d.groups?.[0]?.items.length >= 4 ? { open: d.open === true, groups: d.groups } : null;
  } catch (e) {
    console.error('[showcase]', e instanceof Error ? e.message : e);
    return null;
  }
}

/** Выбранный на витрине товар → форма заявки на той же странице. */
export const PICK_EVENT = 'tp:pick-item';

/** «Заказать» → окно «скачайте приложение и зарегистрируйтесь» (components/OrderDialog.tsx). */
export const ORDER_EVENT = 'tp:order';
export type OrderPick = { name: string; price: string; /** строка для формы заявки менеджеру */ lead: string };
