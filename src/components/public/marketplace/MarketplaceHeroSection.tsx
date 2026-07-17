import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function MarketplaceHeroSection() {
  return (
    <PageHero
      eyebrow="Marketplace"
      title="Find AI services by outcome, not buzzword"
      description="Browse expert-ready AI service ideas, compare what each project should include, and move from inspiration to a clear brief faster."
      primaryAction={{ label: "Explore Services", href: ROUTES.MARKETPLACE_PAGE }}
      secondaryAction={{ label: "For Clients", href: ROUTES.CLIENTS_PUBLIC_PAGE }}
      imageUrl={publicHeroImages.marketplace}
      imageAlt="AI service marketplace"
      stats={[
        { value: "6+", label: "AI service lanes" },
        { value: "Expert", label: "Ready categories" },
        { value: "Fast", label: "Brief planning" },
      ]}
      previewTitle="Service discovery"
      previewItems={["Category match", "Scope checklist", "Expert skills", "Project brief"]}
    />
  );
}

export default MarketplaceHeroSection;
