import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ClientsHeroSection() {
  return (
    <PageHero
      eyebrow="For Clients"
      title="Hire AI experts with a clearer plan"
      description="Turn an AI idea into a structured brief, compare expert proposals, and keep delivery, payment, and files inside one workflow."
      primaryAction={{ label: "Start as Client", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "Browse Experts", href: ROUTES.EXPERTS_PUBLIC_PAGE }}
      imageUrl={publicHeroImages.clients}
      imageAlt="Clients working with AI experts"
      stats={[
        { value: "Brief", label: "Scope-first project" },
        { value: "3+", label: "Plans to compare" },
        { value: "Escrow", label: "Milestone support" },
      ]}
      previewTitle="Client workflow"
      previewItems={["Post requirements", "Compare proposals", "Fund milestone", "Approve delivery"]}
    />
  );
}

export default ClientsHeroSection;
