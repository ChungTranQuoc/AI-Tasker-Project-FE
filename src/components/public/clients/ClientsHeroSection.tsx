import FeatureCard from "@/components/public/cards/FeatureCard";
import PageHero from "@/components/public/common/PageHero";
import { heroPreviewFeatures } from "@/data/public-pages/heroPreview";
import { ROUTES } from "@/models/routePath";

function ClientsHeroSection() {
  return (
    <PageHero
      eyebrow="For Clients"
      title="Hire AI experts with confidence"
      description="Post your AI project, compare proposals, and manage delivery in one public workflow."
      primaryAction={{ label: "Start as Client", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "Browse Experts", href: ROUTES.EXPERTS_PUBLIC_PAGE }}
    >
      <div className="grid h-full gap-4">
        {heroPreviewFeatures.slice(0, 2).map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </PageHero>
  );
}

export default ClientsHeroSection;

