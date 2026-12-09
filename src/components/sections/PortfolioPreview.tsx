import Button from '@/components/common/Button';
import PortfolioCard from '@/components/common/PortfolioCard';
import { portfolio } from '@/data/portfolio';

export default function PortfolioPreview() {
  const items = portfolio.slice(0, 4);

  return (
    <section id="portfolio-preview" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-h2 mb-4">완료된 작업 사례</h2>
          <p className="text-[18px] text-text-muted">사례마다 공간 크기와 작업 기간을 함께 정리했어요.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14 mb-12">
          {items.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>

        <div className="text-center">
          <Button variant="secondary" size="md" asLink href="/portfolio">
            작업 사례 전체 보기
          </Button>
        </div>
      </div>
    </section>
  );
}
