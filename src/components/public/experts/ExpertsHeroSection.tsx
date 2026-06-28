import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ExpertsHeroSection() {
  return (
    <PageHero
      eyebrow="For Experts"
      title="Turn your AI skills into real projects"
      description="Create a profile, offer AI services, and receive project opportunities from clients."
      primaryAction={{ label: "Start as Expert", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "View Projects", href: ROUTES.PROJECTS_PAGE }}
      imageUrl={publicHeroImages.experts}
      imageAlt="AI experts building projects"
    />
  );
}

export default ExpertsHeroSection;
