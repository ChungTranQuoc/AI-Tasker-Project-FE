import CTASection from "@/components/public/common/CTASection";
import MarketplaceFeaturesSection from "@/components/public/marketplace/MarketplaceFeaturesSection";
import MarketplaceHeroSection from "@/components/public/marketplace/MarketplaceHeroSection";
import MarketplaceServicesSection from "@/components/public/marketplace/MarketplaceServicesSection";
import CategoryShowcaseSection from "@/components/public/sections/CategoryShowcaseSection";
import ComparisonShowcaseSection from "@/components/public/sections/ComparisonShowcaseSection";
import FAQSection from "@/components/public/sections/FAQSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function MarketplaceHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <MarketplaceHeroSection />
      <MarketplaceServicesSection />
      <CategoryShowcaseSection
        title="Every service starts from a business outcome"
        description="Use categories to guide clients toward the right kind of AI expert and project scope."
      />
      <MarketplaceFeaturesSection />
      <ComparisonShowcaseSection />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Found the kind of AI service you need?"
        description="Create a project brief and let experts respond with a concrete delivery plan."
        actionLabel="Create account to post"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default MarketplaceHomePage;
