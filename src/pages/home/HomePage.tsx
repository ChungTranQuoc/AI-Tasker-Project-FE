import FeatureCardsSection from "@/components/home/FeatureCardsSection";
import HeroSection from "@/components/home/HeroSection";

function HomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <HeroSection />
      <FeatureCardsSection />
    </div>
  );
}

export default HomePage;
