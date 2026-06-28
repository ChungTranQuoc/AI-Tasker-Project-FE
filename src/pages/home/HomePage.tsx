import FeatureCardsSection from "@/components/home/FeatureCardsSection";
import HeroSection from "@/components/home/HeroSection";
import TechStackMarquee from "@/components/home/TechStackMarquee";

function HomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <HeroSection />
      <FeatureCardsSection />
      <TechStackMarquee />
    </div>
  );
}

export default HomePage;
