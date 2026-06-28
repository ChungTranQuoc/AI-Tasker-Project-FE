import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function PricingHeroSection() {
  return (
    <PageHero
      eyebrow="Pricing"
      title="Transparent AI project workflow"
      description="AITasker focuses on clear project information, fair expert services, and organized collaboration between clients and experts."
      primaryAction={{ label: "Get Started", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "About", href: ROUTES.ABOUT_PAGE }}
      imageUrl={publicHeroImages.pricing}
      imageAlt="Transparent AI project workflow"
    />
  );
}

export default PricingHeroSection;
