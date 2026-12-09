'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from '@/components/common/BrandLogo';
import { company } from '@/data/company';

const menuItems = [
  { label: '업체소개', href: '/about' },
  { label: '서비스', href: '/service' },
  { label: '작업사례', href: '/portfolio' },
  { label: '고객후기', href: '/review' },
  { label: 'FAQ', href: '/faq' },
  { label: '문의하기', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // 맨 위에서는 투명하게 두고, 스크롤하면 흰 배경으로 바꾼다.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 페이지를 옮기면 모바일 메뉴를 닫는다.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // 모바일 메뉴가 열려 있는 동안: 뒤 페이지 스크롤을 막고, Esc로 닫을 수 있게 한다.
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  // 메뉴가 열려 있으면 흰 배경으로 고정해서 메뉴 패널과 이어지게 한다.
  const solid = scrolled || menuOpen;
  const headerTone = solid ? 'bg-white border-b border-border' : 'bg-transparent border-b border-transparent';
  const textTone = solid ? 'text-text-dark hover:text-navy' : 'text-white/90 hover:text-white';
  const underlineTone = solid ? 'after:bg-navy' : 'after:bg-white';

  return (
    <header className={`fixed top-0 w-full z-50 transition-colors duration-300 ${headerTone}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2">
        <Link href="/" className="shrink-0" aria-label="새벽빛 청소 홈">
          <BrandLogo size="lg" inverse={!solid} />
        </Link>

        {/* 데스크톱 메뉴: 현재 페이지는 굵게 + 밑줄 */}
        <ul className="hidden lg:flex ml-auto gap-8 items-center">
          {menuItems.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-[17px] transition-colors ${textTone} ${
                    active
                      ? `font-bold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full ${underlineTone}`
                      : 'font-medium'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* 모바일 메뉴 버튼: 열리면 X로 바뀐다 */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          className={`lg:hidden shrink-0 p-2 -mr-2 ${solid ? 'text-text-dark' : 'text-white'}`}
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* 모바일 메뉴 패널: 헤더 아래 화면 전체 */}
      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden fixed inset-x-0 top-20 bottom-0 bg-white overflow-y-auto">
          <div className="flex min-h-full flex-col px-4 sm:px-6 pb-8">
            <ul className="border-t border-border">
              {menuItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="border-b border-border">
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between py-5 text-[20px] ${
                        active ? 'font-bold text-navy' : 'font-semibold text-text-dark'
                      }`}
                    >
                      {item.label}
                      <span aria-hidden="true" className="text-text-muted/60">
                        ›
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* 메뉴를 열었다가 바로 연락하려는 사람을 위한 전화 버튼 */}
            <div className="mt-auto pt-10">
              <a
                href={`tel:${company.phone}`}
                className="flex h-14 items-center justify-center rounded-md bg-navy text-lg font-bold text-white hover:bg-navy/90"
              >
                전화 상담 {company.phone}
              </a>
              <p className="mt-3 text-center text-sm text-text-muted">{company.businessHours}</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
