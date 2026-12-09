import Accordion from '@/components/common/Accordion';
import { faqs } from '@/data/faqs';

// 홈에는 맡기기 전 가장 걱정하는 질문만 둔다. 전체 목록은 /faq 페이지에서 본다.
// 순서: 견적 → 추가 요금 → 소요 시간 → 파손 → 불만족
const HOME_FAQ_IDS = ['2', '6', '3', '8', '5'];

export default function FaqPreview() {
  const items = HOME_FAQ_IDS.map((id) => faqs.find((faq) => faq.id === id)).filter(
    (faq): faq is (typeof faqs)[number] => Boolean(faq),
  );

  return (
    <section id="faq" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
        {/* 데스크톱: 스크롤하는 동안 질문 목록 옆에 붙어 있다가 섹션이 끝나면 함께 올라간다 */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-h2 mb-5 break-keep">
            맡기기 전에
            <br />
            자주 묻는 질문
          </h2>
          <p className="text-[18px] text-text-muted break-keep mb-8">
            추가 요금, 견적, 소요 시간, 파손 처리처럼
            <br className="hidden lg:block" />
            가장 많이 묻는 질문을 모았어요.
          </p>
          <a
            href="/faq"
            className="inline-flex items-center px-6 py-3 rounded-md border border-navy/20 bg-white text-base font-semibold text-text-dark hover:bg-navy hover:border-navy hover:text-white transition-colors"
          >
            질문 전체 보기
          </a>
        </div>

        <div className="lg:col-span-8">
          <Accordion items={items} defaultOpenId={items[0]?.id} />
        </div>
      </div>
    </section>
  );
}
