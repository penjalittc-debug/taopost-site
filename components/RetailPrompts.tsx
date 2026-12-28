'use client';

import { usePathname } from 'next/navigation';
import ExitIntent from './ExitIntent';
import StickyMobileCTA from './StickyMobileCTA';

export default function RetailPrompts() {
  const path = usePathname();
  if (path === '/kargo-dostavka' || path.startsWith('/kargo-dostavka/')) return null;
  return (
    <>
      <StickyMobileCTA />
      <ExitIntent />
    </>
  );
}
