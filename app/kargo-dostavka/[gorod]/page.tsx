import { notFound } from 'next/navigation';
import { cargoCities } from '@/lib/cargoCities';
import { Landing, meta } from '../Landing';

type Props = { params: Promise<{ gorod: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => cargoCities.map(({ slug: gorod }) => ({ gorod }));
async function selected({ params }: Props) {
  const { gorod } = await params;
  return cargoCities.find((c) => c.slug === gorod) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return meta(await selected(props));
}
export default async function Route(props: Props) {
  return <Landing city={await selected(props)} />;
}
