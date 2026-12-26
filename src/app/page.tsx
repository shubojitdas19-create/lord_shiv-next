import { HeroBanner } from "@/components/HeroBanner";
import { CategorySection } from "@/components/CategorySection";
import { LiveSaleBanner } from "@/components/LiveSaleBanner";
import { TrendingProducts } from "@/components/TrendingProducts";
import { SocialFeedSection } from "@/components/SocialFeedSection";
import { BudgetAndTrustSection } from "@/components/BudgetAndTrustSection";

export default function HomePage() {
  return (
    <div className="pb-10">
      <HeroBanner />
      <CategorySection />
      <LiveSaleBanner />
      <TrendingProducts />
      <SocialFeedSection />
      <BudgetAndTrustSection />
    </div>
  );
}
