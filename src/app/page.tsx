import TopRankingSection from '@/components/landing/TopRankingSection';
import BrandInsightSection from '@/components/landing/BrandInsightSection';

export default function LandingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight mb-1">Home</h1>
        <p className="text-muted-foreground text-sm">
          Discover top influencers and trending brands
        </p>
      </div>
      <TopRankingSection />
      <BrandInsightSection />
    </div>
  );
}
