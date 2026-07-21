import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function PricingHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Pricing"
      title="Transparent project terms before work starts"
      description="AITasker helps clients and experts understand scope, milestones, payment status, invoice details, and delivery expectations."
      primaryAction={{ label: "Create account to get started", href: registerPath }}
      secondaryAction={{ label: "Sign in to continue", href: loginPath }}
      imageUrl={publicHeroImages.pricing}
      imageAlt="Transparent AI project workflow"
      stats={[
        { value: "0", label: "Hidden subscription copy" },
        { value: "Escrow", label: "Payment clarity" },
        { value: "Invoice", label: "Reusable dialog" },
      ]}
      previewTitle="Pricing confidence"
      previewItems={["Scope clarity", "Milestone payment", "Invoice records", "Dispute support"]}
    />
  );
}

export default PricingHeroSection;
