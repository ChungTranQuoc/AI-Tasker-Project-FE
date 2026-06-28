import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function AboutHeroSection() {
  return (
    <PageHero
      eyebrow="About AITasker"
      title="About AITasker"
      description="AITasker connects clients who need AI solutions with experts who can design, build, and deliver them."
      primaryAction={{ label: "Explore Marketplace", href: ROUTES.MARKETPLACE_PAGE }}
      secondaryAction={{ label: "Join Now", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      imageUrl={publicHeroImages.about}
      imageAlt="AITasker collaboration"
    />
  );
}

export default AboutHeroSection;
