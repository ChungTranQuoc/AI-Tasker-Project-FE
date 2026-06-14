import PricingCard from "@/components/public/cards/PricingCard";
import PageHero from "@/components/public/common/PageHero";
import { pricingPlans } from "@/data/public-pages/pricing";
import { ROUTES } from "@/models/routePath";

function PricingHeroSection() {
  return (
    <PageHero
      eyebrow="Pricing"
      title="Simple pricing for every AI project"
      description="Use simple platform packages as placeholders while the payment logic is still being built."
      primaryAction={{ label: "Get Started", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "About", href: ROUTES.ABOUT_PAGE }}
    >
      <PricingCard {...pricingPlans[0]} />
    </PageHero>
  );
}

export default PricingHeroSection;

