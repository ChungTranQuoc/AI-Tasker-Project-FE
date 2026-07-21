import CTASection from "@/components/public/common/CTASection";
import PricingComparisonSection from "@/components/public/pricing/PricingComparisonSection";
import PricingFAQSection from "@/components/public/pricing/PricingFAQSection";
import PricingHeroSection from "@/components/public/pricing/PricingHeroSection";
import PricingPlansSection from "@/components/public/pricing/PricingPlansSection";
import StatsBandSection from "@/components/public/sections/StatsBandSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { proofStats } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function PricingHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <PricingHeroSection />
      <StatsBandSection stats={proofStats} />
      <PricingPlansSection />
      <PricingComparisonSection />
      <TestimonialsSection />
      <PricingFAQSection />
      <CTASection
        title="Make payment and delivery easier to understand"
        description="Create an account and use the project workflow where invoices, milestones, and handoff stay connected."
        actionLabel="Create account to get started"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default PricingHomePage;
