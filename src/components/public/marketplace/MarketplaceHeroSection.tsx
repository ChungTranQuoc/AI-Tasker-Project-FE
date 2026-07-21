import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function MarketplaceHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Marketplace"
      title="Find AI services by outcome, not buzzword"
      description="Browse expert-ready AI service ideas, compare what each project should include, and move from inspiration to a clear brief faster."
      primaryAction={{ label: "Create account to explore", href: registerPath }}
      secondaryAction={{ label: "Sign in to continue", href: loginPath }}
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
