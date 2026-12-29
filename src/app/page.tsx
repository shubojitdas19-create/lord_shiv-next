import { Suspense } from "react";
import { HeroBanner } from "@/components/HeroBanner";
import { CategorySection } from "@/components/CategorySection";
import { LiveSaleBanner } from "@/components/LiveSaleBanner";
import { TrendingProducts } from "@/components/TrendingProducts";
import { SocialFeedSection } from "@/components/SocialFeedSection";
import { BudgetAndTrustSection } from "@/components/BudgetAndTrustSection";
import { StoreJsonLd } from "@/components/seo/JsonLd";
import { getStoreProducts } from "@/lib/api/client";

async function LiveTrendingProducts() {
  const products = await getStoreProducts({ limit: 8 });
  return <TrendingProducts products={products} />;
}

export default function HomePage() {
  return (
    <div className="pb-10">
      <StoreJsonLd />
      <HeroBanner />
      <CategorySection />
      <LiveSaleBanner />
      <Suspense fallback={<TrendingProducts />}>
        <LiveTrendingProducts />
      </Suspense>
      <SocialFeedSection />
      <BudgetAndTrustSection />
    </div>
  );
}
