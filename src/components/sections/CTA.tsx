import InquiryForm from '@/components/sections/InquiryForm';
import Image from 'next/image';
import { company } from '@/data/company';

export default function CTA() {
  const contacts = [
    { label: '전화 상담', value: company.phone, href: `tel:${company.phone}` },
    { label: '이메일', value: company.email },
    { label: '상담 시간', value: company.businessHours },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-20 md:py-24 scroll-mt-20">
      <Image
        src="/images/brand-team.webp"
        alt=""
        fill
        quality={90}
        sizes="100vw"
        className="object-cover object-center opacity-60"
      />
      {/* 왼쪽 글씨 쪽은 짙게, 폼 쪽은 사진이 비치도록 옅게 */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/55" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 text-white">
          <h2 className="text-h2 mb-5 break-keep">
            청소 일정이 잡혔다면,
            <br />
            견적부터 편하게 물어보세요
          </h2>
          <p className="text-[18px] text-white/80 leading-[1.5] break-keep mb-10">
            공간 유형, 면적, 희망 일정만 알려 주세요.
            <br className="hidden lg:block" />
            확인 후 맞춤 견적을 안내드려요.
          </p>

          {/* 폼 대신 바로 연락하고 싶은 분을 위한 연락처 */}
          <dl className="border-t border-white/20">
            {contacts.map((item) => (
              <div key={item.label} className="flex items-baseline justify-between gap-6 py-5 border-b border-white/20">
                <dt className="shrink-0 text-sm text-white/60">{item.label}</dt>
                <dd className="text-right">
                  {item.href ? (
                    <a href={item.href} className="text-lg font-semibold text-white hover:text-white/80 break-all">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-base text-white/90">{item.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="inquiry-form" className="lg:col-span-7 rounded-lg bg-white p-6 sm:p-8 md:p-10">
          <h3 className="text-[22px] font-bold mb-1">견적 문의</h3>
          <p className="text-sm text-text-muted mb-8">
            <span className="text-navy">*</span> 표시는 꼭 적어 주세요.
          </p>
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
