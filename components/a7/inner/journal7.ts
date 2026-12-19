// Темы и иллюстрации статей из макета A7 Ready (source/articles.js): тема для фильтров блога,
// значок-иллюстрация (.object o-*) и есть ли у статьи обложка. Тексты статей — из lib/blog.ts сайта.
export const JOURNAL7: Record<string, { topic: string; obj: string; idx: number; cover: boolean }> = {
  'kargo-ili-belaya-dostavka': { topic: 'Доставка', obj: 'truck', idx: 0, cover: true },
  'kak-schitaetsya-ves-posylki': { topic: 'Доставка', obj: 'scale', idx: 1, cover: false },
  'chto-takoe-vykup-tovara': { topic: 'Покупки', obj: 'link', idx: 2, cover: false },
  'skolko-stoit-dostavka-iz-kitaya-za-kg': { topic: 'Доставка', obj: 'calc', idx: 3, cover: true },
  'chto-nosyat-v-shankhae-vesnoy-2026': { topic: 'Покупки', obj: 'bag', idx: 4, cover: true },
  'razmernaya-setka-kitayskoy-odezhdy': { topic: 'Покупки', obj: 'shoe', idx: 5, cover: false },
  'normy-besposhlinogo-vvoza-2026': { topic: 'Доставка', obj: 'shield', idx: 6, cover: false },
  'kak-nayti-tovar-na-taobao-po-foto': { topic: 'Taobao', obj: 'phone', idx: 7, cover: false },
  'chto-nelzya-vezti-iz-kitaya': { topic: 'Доставка', obj: 'box', idx: 8, cover: false },
  'taobao-vs-pinduoduo': { topic: 'Pinduoduo', obj: 'bag', idx: 9, cover: true },
  'kak-zakazat-s-poizon-iz-rossii-2026': { topic: 'Poizon', obj: 'shoe', idx: 10, cover: true },
  'poizon-original-ili-poddelka': { topic: 'Poizon', obj: 'shield', idx: 11, cover: true },
  'dostavka-s-poizon-v-rossiyu-sroki-i-cena': { topic: 'Доставка', obj: 'plane', idx: 12, cover: false },
  'poizon-cherez-posrednika-ili-samomu': { topic: 'Poizon', obj: 'calc', idx: 13, cover: false },
  'poizon-otzyvy-pokupateley': { topic: 'Poizon', obj: 'mail', idx: 14, cover: false },
  'prilozhenie-poizon-kak-skachat-i-polzovatsya': { topic: 'Poizon', obj: 'phone', idx: 15, cover: false },
  'kak-vybrat-razmer-na-poizon': { topic: 'Poizon', obj: 'shoe', idx: 16, cover: false },
  'krossovki-s-poizon-kak-zakazat': { topic: 'Poizon', obj: 'shoe', idx: 17, cover: false },
  'ceny-na-poizon-v-rublyah': { topic: 'Poizon', obj: 'calc', idx: 18, cover: false },
  'poizon-chto-eto-dewu': { topic: 'Poizon', obj: 'book', idx: 19, cover: false },
  'odezhda-s-poizon-kak-zakazat': { topic: 'Poizon', obj: 'bag', idx: 20, cover: false },
  'kak-otsledit-zakaz-s-poizon': { topic: 'Доставка', obj: 'pin', idx: 21, cover: false },
  'kak-zakazat-s-taobao-v-rossiyu': { topic: 'Taobao', obj: 'book', idx: 22, cover: false },
  'kak-zaregistrirovatsya-na-taobao-iz-rossii': { topic: 'Taobao', obj: 'key', idx: 23, cover: true },
  'posrednik-taobao-kak-vybrat': { topic: 'Taobao', obj: 'help', idx: 24, cover: true },
  'kak-zakazat-s-pinduoduo-v-rossiyu': { topic: 'Pinduoduo', obj: 'box', idx: 25, cover: false },
  'kak-zakazat-optom-s-1688-2026': { topic: '1688', obj: 'pallet', idx: 26, cover: false },
};
export const JOURNAL7_TOPICS = ['Все', 'Покупки', 'Доставка', 'Taobao', 'Poizon', 'Pinduoduo', '1688'];
/** Темы статьи, как jTopicsOf в макете: основная плюс дополнительные для нескольких статей. */
export function topicsOf(slug: string): string[] {
  const j = JOURNAL7[slug];
  if (!j) return [];
  return [j.topic, ...([9, 6, 8].includes(j.idx) ? ['Покупки'] : []), ...([12, 21].includes(j.idx) ? ['Poizon'] : []), ...(j.idx === 9 ? ['Taobao'] : [])];
}
