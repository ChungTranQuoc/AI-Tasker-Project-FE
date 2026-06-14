import ValueCard from "@/components/public/cards/ValueCard";
import PageHero from "@/components/public/common/PageHero";
import { heroPreviewFeatures } from "@/data/public-pages/heroPreview";
import { ROUTES } from "@/models/routePath";

function AboutHeroSection() {
  return (
    <PageHero
      eyebrow="About AITasker"
      title="About AITasker"
      description="AITasker connects clients who need AI solutions with experts who can design, build, and deliver them."
      primaryAction={{ label: "Explore Marketplace", href: ROUTES.MARKETPLACE_PAGE }}
      secondaryAction={{ label: "Join Now", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
    >
      <div className="grid h-full content-center gap-4">
        {heroPreviewFeatures.slice(2, 4).map((feature) => (
          <ValueCard key={feature.title} {...feature} />
        ))}
      </div>
    </PageHero>
  );
}

export default AboutHeroSection;

