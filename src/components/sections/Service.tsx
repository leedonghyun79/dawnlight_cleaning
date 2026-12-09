import Image from 'next/image';
import Link from 'next/link';
import { services } from '@/data/services';

interface ServiceProps {
  // 홈에서는 카드를 서비스 페이지로 연결한다. 서비스 페이지 안에서는 자기 자신이라 링크를 끈다.
  linkCards?: boolean;
}

export default function Service({ linkCards = true }: ServiceProps) {
  return (
    <section id="service" className="py-20 md:py-24 bg-gradient-to-br from-sky via-white to-sky">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-h2 mb-4 break-keep">어떤 공간이든, 맞는 방식으로</h2>
          <p className="text-[18px] text-text-muted break-keep">집, 사무실, 공사 현장마다 청소 방법이 달라요.</p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const card = (
              <>
                <Image
                  src={service.image}
                  alt={`${service.name} 서비스 공간 예시`}
                  fill
                  quality={90}
                  sizes="(max-width: 639px) 190vw, (max-width: 1023px) 95vw, 560px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* 평소: 제목 뒤에만 옅게 깔아서 사진이 잘 보이게 한다 */}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-navy/55 to-transparent" />
                {/* 설명용 덮개: 모바일은 항상, 데스크톱은 호버할 때만 */}
                <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-navy/75 via-navy/30 to-transparent transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-[22px] font-bold text-white break-keep drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
                    {service.name}
                  </h3>
                  {/* 터치 기기엔 호버가 없어서, lg 미만에서는 설명을 처음부터 펼쳐 둔다 */}
                  <div className="grid grid-rows-[1fr] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300">
                    <div className="overflow-hidden">
                      <p className="mt-3 text-[17px] text-white/90 leading-[1.3] break-keep transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            );

            const cardClass =
              'group relative block aspect-[4/5] rounded-lg overflow-hidden transition-transform duration-300';

            return (
              <li key={service.id}>
                {linkCards ? (
                  <Link
                    href="/service"
                    aria-label={`${service.name} 서비스 자세히 보기`}
                    className={`${cardClass} hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2`}
                  >
                    {card}
                  </Link>
                ) : (
                  <div className={cardClass}>{card}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
