import Image from 'next/image';
import { categoryLabels, type PortfolioItem } from '@/data/portfolio';

export default function PortfolioCard({ item }: { item: PortfolioItem }) {
  // 정기관리는 기간이 아니라 방문 주기라서 라벨을 바꾼다.
  const durationLabel = item.category === 'maintenance' ? '관리 주기' : '작업 기간';

  return (
    <article className="group flex flex-col bg-white rounded-lg overflow-hidden border border-navy/10 hover:-translate-y-1 transition-transform duration-300">
      <div className="relative w-full aspect-[16/10] bg-sky overflow-hidden">
        <Image
          src={item.image}
          alt={`${item.title} 공간 예시`}
          fill
          quality={90}
          sizes="(max-width: 767px) 100vw, 600px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 px-3 py-1 rounded-full bg-white/95 text-text-dark text-sm font-bold">
          {categoryLabels[item.category]}
        </span>
      </div>

      <div className="flex flex-col flex-1 p-6 md:p-7">
        <h3 className="text-h4 mb-2 break-keep">{item.title}</h3>
        <p className="text-base text-text-muted leading-[1.3] mb-6 break-keep">{item.description}</p>

        <dl className="mt-auto grid grid-cols-2 pt-5 border-t border-navy/10">
          <div>
            <dt className="text-sm text-text-muted mb-1">공간 면적</dt>
            <dd className="text-xl font-bold text-text-dark">{item.size}</dd>
          </div>
          <div className="pl-5 border-l border-navy/10">
            <dt className="text-sm text-text-muted mb-1">{durationLabel}</dt>
            <dd className="text-xl font-bold text-text-dark">{item.duration}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
