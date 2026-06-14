import ExpertsFeaturesSection from "@/components/public/experts/ExpertsFeaturesSection";
import ExpertsHeroSection from "@/components/public/experts/ExpertsHeroSection";
import ExpertsProcessSection from "@/components/public/experts/ExpertsProcessSection";

function ExpertsHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <ExpertsHeroSection />
      <ExpertsFeaturesSection />
      <ExpertsProcessSection />
    </div>
  );
}

export default ExpertsHomePage;
