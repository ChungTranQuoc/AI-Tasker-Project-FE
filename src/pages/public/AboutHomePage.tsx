import AboutArticleSection from "@/components/public/about/AboutArticleSection";
import AboutFeatureSection from "@/components/public/about/AboutFeatureSection";
import AboutHeroSection from "@/components/public/about/AboutHeroSection";

function AboutHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <AboutHeroSection />
      <AboutArticleSection />
      <AboutFeatureSection />
    </div>
  );
}

export default AboutHomePage;
