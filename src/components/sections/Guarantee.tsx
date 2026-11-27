const icons = [
  // 공간별 체크 항목: 체크리스트
  <>
    <path d="M9 3h6v3H9z" />
    <path d="M7 5H6v16h12V5h-1" />
    <path d="M9 12l2 2 4-4" />
  </>,
  // 정직한 견적: 견적서
  <>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 8h6M9 12h6M9 16h4" />
  </>,
  // 재청소 보장: 순환 화살표
  <>
    <path d="M20 12a8 8 0 1 1-2.3-5.6" />
    <path d="M20 4v5h-5" />
  </>,
  // 배상보험: 방패
  <>
    <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </>,
];

type Reason = {
  title: string;
  // 카드에서 크게 보여줄 핵심 수치. prefix/suffix는 작게, value는 크게 표시된다.
  highlight: { prefix?: string; value: string; suffix?: string };
  description: string;
};

// TODO: highlight 수치는 임시값. 실제 체크 항목 수, A/S 기간, 보험 보장 한도로 교체 필요.
const reasons: Reason[] = [
  {
    title: '공간별 체크 항목',
    highlight: { value: '120', suffix: '개 항목' },
    description: '공간 유형마다 정해진 체크리스트로 놓치는 곳 없이 작업해요.',
  },
  {
    title: '정직한 견적',
    highlight: { prefix: '추가 비용', value: '0원' },
    description: '현장 확인 후 확정한 견적 그대로, 작업 중 추가 청구는 없어요.',
  },
  {
    title: '사후 A/S 보장',
    highlight: { value: '7일', suffix: ' 이내 재방문' },
    description: '미흡한 부분이 있으면 다시 방문해 무료로 보완해 드려요.',
  },
  {
    title: '배상보험 가입',
    highlight: { prefix: '최대', value: '1억', suffix: '원 보장' },
    description: '작업 중 생길 수 있는 파손까지 보험으로 책임져요.',
  },
];

export default function Guarantee() {
  return (
    <section id="guarantee" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-h2 mb-4">새벽빛 청소를 선택해야 할 이유</h2>
          <p className="text-[18px] text-text-muted">맡기기 전에 드는 걱정, 네 가지로 덜어 드립니다.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {reasons.map((reason, idx) => (
            <div
              key={reason.title}
              className="group bg-sky text-text-dark rounded-lg p-8 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-white transition-colors duration-300 group-hover:bg-navy">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-navy transition-colors duration-300 group-hover:text-white"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {icons[idx]}
                  </svg>
                </div>
                <span className="text-sm font-bold tracking-widest text-navy/30 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <p className="text-navy mb-3 break-keep">
                {reason.highlight.prefix && (
                  <span className="text-base font-semibold mr-1">{reason.highlight.prefix}</span>
                )}
                <span className="text-4xl font-bold tracking-tight tabular-nums">{reason.highlight.value}</span>
                {reason.highlight.suffix && (
                  <span className="text-base font-semibold">{reason.highlight.suffix}</span>
                )}
              </p>

              <h3 className="text-h4 mb-2">{reason.title}</h3>
              <p className="text-base text-text-muted leading-relaxed break-keep">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
