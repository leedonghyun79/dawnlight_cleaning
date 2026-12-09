import CountUp from '@/components/common/CountUp';
import { reviewStats } from '@/data/reviews';

const stats = [
  { value: `${reviewStats.satisfaction}%`, label: '고객 만족도' },
  { value: `${reviewStats.totalServices}건`, label: '누적 청소 건수' },
  { value: `${reviewStats.reuseRate}%`, label: '재이용 의향' },
];

export default function StatsBand() {
  return (
    <section className="bg-navy h-[220px] flex items-center">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-3 text-center divide-x divide-white/15">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse px-2 md:px-6 py-2">
              <dt className="text-base text-sky mt-3">{stat.label}</dt>
              <dd>
                                <CountUp
                  value={stat.value}
                  className="text-4xl md:text-6xl font-bold text-white tabular-nums"
                  suffixClassName="text-dawn"
                />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
