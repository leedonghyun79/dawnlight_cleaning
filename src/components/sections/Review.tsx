'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { reviews, type ReviewTag } from '@/data/reviews';
import BrandLogo from '@/components/common/BrandLogo';

const tagLabels: Record<ReviewTag, string> = {
  'move-in': '입주·이사',
  maintenance: '정기 관리',
  commercial: '상업 공간',
  office: '사무실',
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex shrink-0 gap-0.5 text-base text-dawn" aria-label={`별점 ${rating}점`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i}>{i < rating ? '★' : '☆'}</span>
      ))}
    </div>
  );
}

interface ReviewProps {
  // carousel: 홈에서 가로로 넘기는 방식. grid: 고객후기 페이지에서 3열로 전부 보여주는 방식.
  variant?: 'carousel' | 'grid';
}

const GRID_PAGE_SIZE = 8;

export default function Review({ variant = 'carousel' }: ReviewProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(1);
  const isCarousel = variant === 'carousel';
  const totalPages = Math.ceil(reviews.length / GRID_PAGE_SIZE);
  const visibleReviews = isCarousel
    ? reviews
    : reviews.slice((page - 1) * GRID_PAGE_SIZE, page * GRID_PAGE_SIZE);

  // 5초마다 한 장씩 자동으로 넘긴다. 마우스·터치·포커스가 있으면 멈추고, 움직임 줄이기 설정이면 끈다.
  useEffect(() => {
    const track = trackRef.current;
    if (!isCarousel || !track || reviews.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let paused = false;
    const timer = window.setInterval(() => {
      if (paused) return;
      const card = track.firstElementChild as HTMLElement | null;
      if (!card) return;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      if (atEnd) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: card.offsetWidth + 24, behavior: 'smooth' });
      }
    }, 5000);

    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };

    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', resume);
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('touchend', resume);
    track.addEventListener('focusin', pause);
    track.addEventListener('focusout', resume);

    return () => {
      window.clearInterval(timer);
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', resume);
      track.removeEventListener('touchstart', pause);
      track.removeEventListener('touchend', resume);
      track.removeEventListener('focusin', pause);
      track.removeEventListener('focusout', resume);
    };
  }, [isCarousel]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const listClass = isCarousel
    ? 'flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';

  const cardPosition = isCarousel
    ? 'snap-start shrink-0 w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]'
    : 'w-full';

  const arrowClass =
    'w-12 h-12 rounded-full border border-navy/20 bg-white text-text-dark text-2xl leading-none hover:bg-navy hover:text-white hover:border-navy transition-colors';

  return (
    <section id="review" className="py-20 md:py-24 bg-sky">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isCarousel && (
          <div className="flex items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-h2 mb-3">고객이 남긴 후기</h2>
              <p className="text-[18px] text-text-muted">맡겨 본 분들이 직접 남긴 이야기예요.</p>
            </div>
            {reviews.length > 1 && (
              <div className="hidden md:flex shrink-0 gap-2">
                <button type="button" onClick={() => scrollByCard(-1)} aria-label="이전 후기" className={arrowClass}>
                  ‹
                </button>
                <button type="button" onClick={() => scrollByCard(1)} aria-label="다음 후기" className={arrowClass}>
                  ›
                </button>
              </div>
            )}
          </div>
        )}

        {!isCarousel && (
          <div className="text-center mb-12">
            <h2 className="text-h2 mb-4 break-keep">고객이 남긴 후기</h2>
            <p className="text-[18px] text-text-muted break-keep">
              입주 청소부터 사무실 정기 관리까지, 맡겨 본 분들이 직접 남긴 이야기예요.
            </p>
          </div>
        )}

        <div className="relative">
          {!isCarousel && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
            >
              <div className="scale-[2.5] opacity-[0.07]">
                <BrandLogo size="lg" />
              </div>
            </div>
          )}
          <div ref={trackRef} className={listClass}>
            {visibleReviews.map((review) => {
              // 이름은 성만 보이게 가린 형태(김**)로, 동의받은 경우에만 쓴다. 없으면 '고객님'.
              const author = review.initial ?? '고객님';
              const details = [review.region, review.size].filter(Boolean).join(' · ');

              return (
                <article
                  key={review.id}
                  className={`${cardPosition} flex flex-col overflow-hidden rounded-lg bg-white border border-navy/10`}
                >
                  {review.photo && (
                    <div className="relative aspect-[16/9] bg-sky">
                      <Image
                        src={review.photo}
                        alt={`${review.title} 작업 후 사진`}
                        fill
                        quality={90}
                        sizes="(min-width: 1024px) 33vw, 85vw"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <p className="text-sm font-semibold text-text-muted">{tagLabels[review.tag]}</p>
                      {review.rating !== undefined && <Stars rating={review.rating} />}
                    </div>

                    <h3 className="text-[22px] font-bold mb-3 break-keep">{review.title}</h3>
                    <p className="text-[18px] text-text-muted leading-[1.5] break-keep">{review.content}</p>

                    <div className="mt-auto pt-6">
                      <div className="pt-5 border-t border-navy/10 flex items-baseline justify-between gap-3">
                        <p className="text-base font-semibold text-text-dark">{author}</p>
                        {details && <p className="text-sm text-text-muted">{details}</p>}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {!isCarousel && totalPages > 1 && (
            <nav aria-label="후기 페이지" className="flex justify-center gap-2 mt-12">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  aria-current={page === num ? 'page' : undefined}
                  className={`w-11 h-11 rounded-full font-semibold transition-colors ${
                    page === num ? 'bg-navy text-white' : 'bg-white text-text-dark hover:bg-navy/10'
                  }`}
                >
                  {num}
                </button>
              ))}
            </nav>
          )}

          {/* 모바일: 화살표는 카드 아래에 둔다 (데스크톱은 제목 오른쪽) */}
          {isCarousel && reviews.length > 1 && (
            <div className="flex md:hidden justify-center gap-2 mt-6">
              <button type="button" onClick={() => scrollByCard(-1)} aria-label="이전 후기" className={arrowClass}>
                ‹
              </button>
              <button type="button" onClick={() => scrollByCard(1)} aria-label="다음 후기" className={arrowClass}>
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
