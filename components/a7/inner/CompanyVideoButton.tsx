'use client';
import type { ReactNode } from 'react';
import { openA7Modal } from '../A7Modal';

export default function CompanyVideoButton({ children }: { children: ReactNode }) {
  return <button id="companyVideo" type="button" onClick={() => openA7Modal('video')}>{children}</button>;
}
