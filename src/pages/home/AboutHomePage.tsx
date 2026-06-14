import AboutHeroSection from "@/components/public/about/AboutHeroSection";
import AboutMissionSection from "@/components/public/about/AboutMissionSection";
import AboutStatsSection from "@/components/public/about/AboutStatsSection";
import AboutValuesSection from "@/components/public/about/AboutValuesSection";

function AboutHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <AboutHeroSection />
      <AboutMissionSection />
      <AboutStatsSection />
      <AboutValuesSection />
    </div>
  );
}

export default AboutHomePage;
