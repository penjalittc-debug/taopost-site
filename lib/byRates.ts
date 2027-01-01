// Курсы для taopost.by. Берём на сервере: посетителю не нужен доступ к чужим адресам из браузера.
async function num(url: string, pick: (d: Record<string, unknown>) => unknown, revalidate: number): Promise<number | null> {
  try {
    const r = await fetch(url, { next: { revalidate }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) return null;
    const v = Number(pick(await r.json()));
    return Number.isFinite(v) && v > 0 ? v : null;
  } catch { return null; }
}

/** Курс Нацбанка РБ: сколько BYN за 100 российских рублей. */
export const getBynPer100 = () => num('https://api.nbrb.by/exrates/rates/RUB?parammode=2', (d) => Number(d.Cur_OfficialRate) * 100 / Number(d.Cur_Scale), 21600);
/** Курс юаня TaoPost — тот же, что в калькуляторе taopost.ru и приложении. */
export const getCnyRate = () => num('https://app.taopost.ru/api/public/calc/rate', (d) => d.cny, 600);
