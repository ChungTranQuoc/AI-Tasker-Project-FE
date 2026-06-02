import FeatureCardsSection from "@/components/home/FeatureCardsSection";
import HeroSection from "@/components/home/HeroSection";
import TrustedBySection from "@/components/home/TrustedBySection";

function HomePage() {
  return (
    <div className="w-full bg-[#FAFAFA] overflow-hidden">
      {/* Hero Section */}
      <HeroSection />
      {/* Trusted Companies Banner */}

      {/* Feature Cards Section */}
      <TrustedBySection />

      <FeatureCardsSection />
      
    </div>
  );
}

export default HomePage;
