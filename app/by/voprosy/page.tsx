import { ByFaq, ByPage, Json, byMeta } from '@/components/by/blocks';
import { BY_FAQ, BY_FAQ_LD } from '@/lib/byFaq';

export const metadata = byMeta('/voprosy', 'Доставка из Китая в Беларусь — вопросы и ответы | TaoPost',
  'Цена и срок доставки в Минск, минимальный вес, оплата из Беларуси, выкуп, хранение и возврат — короткие ответы TaoPost.');

export default function Page() {
  return (
    <ByPage path="/voprosy" crumb="Частые вопросы" title="Доставка из Китая в Беларусь: вопросы и ответы" lede="О цене, сроках, оплате и получении в Беларуси.">
      <Json data={BY_FAQ_LD} />
      <ByFaq items={BY_FAQ} all />
    </ByPage>
  );
}
