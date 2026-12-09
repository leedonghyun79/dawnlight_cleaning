type Reason = {
  // 한눈에 들어오는 키워드 (숫자나 짧은 단어)
  keyword: string;
  // 한 줄로 끝나는 짧은 설명
  description: string;
};

// 다른 업체와 다른 점(현장 견적, 철저한 검수)을 앞에, 보장(A/S, 보험)을 뒤에 둔다.
// TODO: 7일·1억 원은 임시값. 실제 A/S 기간과 보험 보장 한도로 교체 필요.
const reasons: Reason[] = [
  {
    keyword: '현장 견적',
    description: '직접 보고 정한 견적대로 진행하고, 추가 비용은 작업 전에 먼저 알려드려요.',
  },
  {
    keyword: '철저한 검수',
    description: '공간별 점검 항목대로 빠짐없이 작업하고, 마지막 확인은 고객님과 함께해요.',
  },
  {
    keyword: '7일 A/S 무상',
    description: '기준에 못 미친 곳이 있으면 7일 안에 다시 방문해 무상으로 재청소해요.',
  },
  {
    keyword: '1억원 보장',
    description: '작업 중 파손이 생기면 배상보험으로 최대 1억 원까지 보상해요.',
  },
];

export default function Guarantee() {
  return (
    <section id="guarantee" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16">
        {/* 데스크톱: 스크롤하는 동안 오른쪽 리스트 옆에 붙어 있다가 섹션이 끝나면 함께 올라간다 */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-h2 mb-5 break-keep">
            맡기고 나서
            <br />
            걱정할 일이 없도록
          </h2>
          <p className="text-[18px] text-text-muted leading-[1.3] break-keep">
            추가 비용은 없을까, 혹시 망가지진 않을까.
            <br />
            맡기기 전 드는 걱정, 저희가 먼저 챙겼어요.
          </p>
        </div>

        <ul className="lg:col-span-8 border-t border-navy/15">
          {reasons.map((reason) => (
            <li
              key={reason.keyword}
              className="grid sm:grid-cols-[220px_1fr] gap-2 sm:gap-8 sm:items-center py-8 border-b border-navy/15"
            >
              <h3 className="text-3xl font-bold tracking-tight text-text-dark">{reason.keyword}</h3>
              <p className="text-[18px] text-text-muted leading-[1.3] break-keep">{reason.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
