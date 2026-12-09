import { company } from '@/data/company';

interface BrandLogoProps {
  inverse?: boolean;
  // 헤더처럼 크게 보여줄 때는 'lg' (업체명 24px, 아이콘 40px)
  size?: 'base' | 'lg';
}

export default function BrandLogo({ inverse = false, size = 'base' }: BrandLogoProps) {
  const isLarge = size === 'lg';

  return (
    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap">
      {/* public/images/logo-mark.svg와 같은 도형. 어두운 배경(inverse)에서도 반짝이는 앰버로 유지한다 */}
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={isLarge ? 'h-10 w-10' : 'h-8 w-8 sm:h-9 sm:w-9'}
      >
        <g
          fill="none"
          stroke={inverse ? '#FFFFFF' : '#1E3A5F'}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 30 29 11l12 10" />
          <path d="M14 29v23a3 3 0 0 0 3 3h28a3 3 0 0 0 3-3V33" />
          <path d="m23 39 6 6 10-12" />
        </g>
        <path d="m48 5 3.2 8.8L60 17l-8.8 3.2L48 29l-3.2-8.8L36 17l8.8-3.2Z" fill="#F2A33A" />
      </svg>
      <span
        className={`${isLarge ? 'text-[24px]' : 'text-base sm:text-lg'} font-bold tracking-tight ${
          inverse ? 'text-white' : 'text-navy'
        }`}
      >
        {company.name}
      </span>
    </span>
  );
}
