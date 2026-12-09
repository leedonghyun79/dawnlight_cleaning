import Button from '@/components/common/Button';
import Image from 'next/image';

export default function BusinessSummary() {
  return (
    <section id="business-summary" className="py-20 md:py-24 bg-sky">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="text-left">
            <h2 className="text-h2 mb-4 break-keep">
              현장을 먼저 보고,<br />기준대로 마무리합니다
            </h2>
            <p className="text-[18px] text-text-muted leading-[1.5] mb-8 break-keep">
              원룸부터 800평 규모 오피스, 공사 현장까지 맡고 있습니다.
              <br className="hidden lg:block" />
              견적 전에 면적과 오염 상태를 직접 확인하고,
              <br className="hidden lg:block" />
              공간 유형별 점검 항목에 따라 작업을 마무리합니다.
            </p>
            <Button variant="primary" size="md" asLink href="/about">
              업체 소개
            </Button>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/about-cabinet-cleaning-embroidered-v3.webp"
                alt="새벽빛 청소 로고와 업체명이 자수로 새겨진 작업복을 입고 주방 수납장 안쪽을 닦는 작업자의 모습을 표현한 이미지"
                fill
                quality={90}
                sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1279px) 45vw, 576px"
                className="object-cover"
              />
            </div>
          </figure>
        </div>      </div>
    </section>
  );
}
