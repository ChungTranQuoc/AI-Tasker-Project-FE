import CTASection from "@/components/public/common/CTASection";
import AboutHeroSection from "@/components/public/about/AboutHeroSection";
import AboutMissionSection from "@/components/public/about/AboutMissionSection";
import AboutStatsSection from "@/components/public/about/AboutStatsSection";
import AboutValuesSection from "@/components/public/about/AboutValuesSection";
import FAQSection from "@/components/public/sections/FAQSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function AboutHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <AboutHeroSection />
      <AboutMissionSection />
      <AboutStatsSection />
      <AboutValuesSection />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Join the AI project workflow AITasker is building"
        description="Clients and experts both get a cleaner way to explain, compare, manage, and deliver AI work."
        actionLabel="Create account to join"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default AboutHomePage;
