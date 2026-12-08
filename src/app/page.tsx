import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { TrendingCarousel } from "@/components/home/TrendingCarousel";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { StatsSection } from "@/components/home/StatsSection";
import { ViralDeals } from "@/components/home/ViralDeals";
import { LatestReviews } from "@/components/home/LatestReviews";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";

export default function HomePage() {
  return (
    <div className="bg-[#050505]">
      <HeroSection />
      <FeaturedProducts />
      <TrendingCarousel />
      <CategoriesSection />
      <StatsSection />
      <ViralDeals />
      <LatestReviews />
      <NewsletterCTA />
    </div>
  );
}
