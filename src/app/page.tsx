import Hero from "@/components/sections/Hero";
import BusinessSummary from "@/components/sections/BusinessSummary";
import StatsBand from "@/components/sections/StatsBand";
import Guarantee from "@/components/sections/Guarantee";
import Service from "@/components/sections/Service";
import PortfolioPreview from "@/components/sections/PortfolioPreview";
import Review from "@/components/sections/Review";
import FaqPreview from "@/components/sections/FaqPreview";
import CTA from "@/components/sections/CTA";

// 홈 흐름: 첫인상 → 업체 소개 → 실적 수치 → 차별점 → 서비스 → 작업 사례 → 후기 → FAQ → 문의
// 진행 5단계(Process)는 서비스 페이지로 옮겼다.
export default function Home() {
  return (
    <>
      <Hero />
      <BusinessSummary />
      <StatsBand />
      <Guarantee />
      <Service />
      <PortfolioPreview />
      <Review />
      <FaqPreview />
      <CTA />
    </>
  );
}
