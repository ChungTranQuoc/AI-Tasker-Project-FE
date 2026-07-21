import FeatureCardsSection from "@/components/home/FeatureCardsSection";
import HeroSection from "@/components/home/HeroSection";
import HomeHowItWorksSection from "@/components/home/HomeHowItWorksSection";
import CTASection from "@/components/public/common/CTASection";
import CategoryShowcaseSection from "@/components/public/sections/CategoryShowcaseSection";
import ComparisonShowcaseSection from "@/components/public/sections/ComparisonShowcaseSection";
import FAQSection from "@/components/public/sections/FAQSection";
import StatsBandSection from "@/components/public/sections/StatsBandSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { proofStats, publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function HomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <HeroSection />
      <StatsBandSection stats={proofStats} />
      <CategoryShowcaseSection />
      <HomeHowItWorksSection />
      <FeatureCardsSection />
      <ComparisonShowcaseSection />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Ready to turn an AI idea into a managed project?"
        description="Create a client or expert account and use the same workflow shown on the public pages."
        actionLabel="Create account to start"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default HomePage;
