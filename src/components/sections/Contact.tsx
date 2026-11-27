import InquiryForm from '@/components/sections/InquiryForm';

export default function Contact() {
  return (
    <section id="contact-page" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Intro */}
        <div className="lg:sticky lg:top-32">
          <h1 className="text-h2 mb-4">
            청소 날짜가 정해졌다면,
            <br />
            견적부터 받아보세요
          </h1>
          <p className="text-[18px] text-text-muted">
            공간 유형, 면적, 희망 일정 세 가지면 충분해요.
            <br />
            확인 후 맞춤 견적을 안내드립니다.
          </p>
        </div>

        {/* Inquiry Form */}
        <div id="inquiry-form" className="w-full rounded-lg bg-white shadow-[0_12px_48px_rgba(30,58,95,0.06)]">
          <InquiryForm />
        </div>
      </div>
    </section>
  );
}
