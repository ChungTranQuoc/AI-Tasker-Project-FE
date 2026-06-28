import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function MarketplaceHeroSection() {
  return (
    <PageHero
      eyebrow="Marketplace"
      title="Find AI services for your business"
      description="Browse AI service ideas and expert-ready solutions for teams that want to build faster."
      primaryAction={{ label: "Explore Services", href: ROUTES.MARKETPLACE_PAGE }}
      secondaryAction={{ label: "For Clients", href: ROUTES.CLIENTS_PUBLIC_PAGE }}
      imageUrl={publicHeroImages.marketplace}
      imageAlt="AI service marketplace"
    />
  );
}

export default MarketplaceHeroSection;
