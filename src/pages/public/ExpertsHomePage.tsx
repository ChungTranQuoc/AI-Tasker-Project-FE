import ExpertsArticleSection from "@/components/public/experts/ExpertsArticleSection";
import ExpertsFeatureSection from "@/components/public/experts/ExpertsFeatureSection";
import ExpertsHeroSection from "@/components/public/experts/ExpertsHeroSection";

function ExpertsHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <ExpertsHeroSection />
      <ExpertsArticleSection />
      <ExpertsFeatureSection />
    </div>
  );
}

export default ExpertsHomePage;
