// Fixed public source. No shipment or visitor information goes to the Bank of Russia.
export const dynamic = 'force-dynamic';
export async function GET() {
  try {
    // The undated feed can already show tomorrow's announced rate.
    const today = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Moscow',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(new Date());
    const res = await fetch('https://www.cbr.ru/scripts/XML_daily.asp?date_req=' + today, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) throw Error();
    const xml = await res.text();
    const date = xml.match(/<ValCurs[^>]*Date="(\d{2}\.\d{2}\.\d{4})"/)?.[1];
    const usd = xml.match(/<Valute ID="R01235">([\s\S]*?)<\/Valute>/)?.[1];
    const cb = Number(usd?.match(/<Value>([\d,]+)<\/Value>/)?.[1].replace(',', '.'));
    if (!usd?.includes('<CharCode>USD</CharCode>') || !date || !(cb > 0)) throw Error();
    return Response.json({ cb, date }, { headers: { 'Cache-Control': 'public, max-age=900' } });
  } catch {
    return Response.json({ cb: null }, { status: 503 });
  }
}
