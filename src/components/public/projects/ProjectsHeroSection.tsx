import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ProjectsHeroSection() {
  return (
    <PageHero
      eyebrow="Projects"
      title="Explore AI project examples"
      description="Review common AI project ideas that clients can post and experts can build."
      primaryAction={{ label: "Start a Project", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "Marketplace", href: ROUTES.MARKETPLACE_PAGE }}
      imageUrl={publicHeroImages.projects}
      imageAlt="AI project planning"
    />
  );
}

export default ProjectsHeroSection;
