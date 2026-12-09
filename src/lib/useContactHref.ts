'use client';

import { usePathname } from 'next/navigation';

// 메인에서는 하단 문의 섹션으로 스크롤하고, 하위 페이지에서는 문의 페이지로 보낸다.
export function useContactHref() {
  const pathname = usePathname();
  return pathname === '/' ? '#contact' : '/contact';
}
