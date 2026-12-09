import Link from 'next/link';
import { company } from '@/data/company';
import BrandLogo from '@/components/common/BrandLogo';

const menuItems = [
  { label: '업체소개', href: '/about' },
  { label: '서비스', href: '/service' },
  { label: '작업사례', href: '/portfolio' },
  { label: '고객후기', href: '/review' },
  { label: 'FAQ', href: '/faq' },
  { label: '문의하기', href: '/contact' },
];

export default function Footer() {
  // 법적 표기용 사업자 정보: 1줄 사업자 정보 / 2줄 연락처
  const businessInfo = [
    [`대표 ${company.representative}`, `사업자등록번호 ${company.businessRegistration}`],
    [`주소 ${company.address}`, `전화 ${company.phone}`, `이메일 ${company.email}`],
  ];

  return (
    <footer className="bg-text-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-sm text-white/50">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-6">
          <Link href="/" className="inline-block shrink-0" aria-label="새벽빛 청소 홈">
            <BrandLogo inverse />
          </Link>
          <nav aria-label="푸터 메뉴">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[15px] font-medium text-white/80 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-1.5">
          {businessInfo.map((line) => (
            <p key={line[0]} className="flex flex-wrap gap-x-4 gap-y-1 break-keep">
              {line.map((info) => (
                <span key={info}>{info}</span>
              ))}
            </p>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:justify-between gap-2">
          <p className="flex gap-4 text-white/70">
            {/* TODO: 약관·개인정보처리방침 페이지를 만들면 링크로 바꾼다 */}
            <span>이용약관</span>
            <span className="font-semibold">개인정보처리방침</span>
          </p>
          <p>© 2026 {company.name}. 가상 브랜드 데모 사이트입니다.</p>
        </div>
      </div>
    </footer>
  );
}
