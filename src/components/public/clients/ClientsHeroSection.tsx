import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ClientsHeroSection() {
  return (
    <PageHero
      eyebrow="For Clients"
      title="Hire AI experts with confidence"
      description="Post your AI project, compare proposals, and manage delivery in one public workflow."
      primaryAction={{ label: "Start as Client", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "Browse Experts", href: ROUTES.EXPERTS_PUBLIC_PAGE }}
      imageUrl={publicHeroImages.clients}
      imageAlt="Clients working with AI experts"
    />
  );
}

export default ClientsHeroSection;
