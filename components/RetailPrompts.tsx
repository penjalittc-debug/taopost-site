'use client';

import { usePathname } from 'next/navigation';
import ExitIntent from './ExitIntent';
import StickyMobileCTA from './StickyMobileCTA';
import { IS_BY } from '@/lib/by';

export default function RetailPrompts() {
  const path = usePathname();
  if (path === '/kargo-dostavka' || path.startsWith('/kargo-dostavka/')) return null;
  if (IS_BY) return <StickyMobileCTA />;
  return (
    <>
      <StickyMobileCTA />
      <ExitIntent />
    </>
  );
}
