import InquiryForm from '@/components/sections/InquiryForm';
import { company } from '@/data/company';

// 메인 문의 섹션(CTA)과 같은 2단 구성: 왼쪽 안내·연락처, 오른쪽 폼
export default function Contact() {
  const contacts = [
    { label: '전화 상담', value: company.phone, href: `tel:${company.phone}` },
    { label: '이메일', value: company.email },
    { label: '상담 시간', value: company.businessHours },
    { label: '주소', value: company.address },
  ];

  return (
    <section id="contact-page" className="py-20 md:py-24 bg-sky">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* 데스크톱: 폼을 작성하는 동안 왼쪽 안내가 따라 내려온다 */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <h1 className="text-h2 mb-5 break-keep">
            청소 일정이 잡혔다면,
            <br />
            견적부터 편하게 물어보세요
          </h1>
          <p className="text-[18px] text-text-muted leading-[1.5] break-keep mb-10">
            공간 유형, 면적, 희망 일정만 알려 주세요.
            <br className="hidden lg:block" />
            확인 후 맞춤 견적을 안내드려요.
          </p>

          {/* 폼 대신 바로 연락하고 싶은 분을 위한 연락처 */}
          <dl className="border-t border-navy/15">
            {contacts.map((item) => (
              <div key={item.label} className="flex items-baseline justify-between gap-6 py-5 border-b border-navy/15">
                <dt className="shrink-0 text-sm text-text-muted">{item.label}</dt>
                <dd className="text-right">
                  {item.href ? (
                    <a href={item.href} className="text-lg font-semibold text-text-dark hover:text-navy break-all">
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-base text-text-dark break-keep">{item.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="inquiry-form" className="lg:col-span-7 rounded-lg bg-white border border-navy/10 p-6 sm:p-8 md:p-10">
          <h2 className="text-[22px] font-bold mb-1">견적 문의</h2>
          <p className="text-sm text-text-muted mb-8">
            <span className="text-navy">*</span> 표시는 꼭 적어 주세요.
          </p>
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
