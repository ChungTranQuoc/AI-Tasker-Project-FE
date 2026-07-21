import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ClientsHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="For Clients"
      title="Hire AI experts with a clearer plan"
      description="Turn an AI idea into a structured brief, compare expert proposals, and keep delivery, payment, and files inside one workflow."
      primaryAction={{ label: "Create client account", href: registerPath }}
      secondaryAction={{ label: "Sign in to continue", href: loginPath }}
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
