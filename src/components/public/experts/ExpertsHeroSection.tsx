import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ExpertsHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="For Experts"
      title="Turn AI skills into project-ready services"
      description="Build a stronger expert profile, package your AI services, receive invitations, and manage client work with milestones."
      primaryAction={{ label: "Create expert account", href: registerPath }}
      secondaryAction={{ label: "Sign in to continue", href: loginPath }}
      imageUrl={publicHeroImages.experts}
      imageAlt="AI experts building projects"
      stats={[
        { value: "Profile", label: "Skills and proof" },
        { value: "Service", label: "Packaged offers" },
        { value: "Project", label: "Delivery workspace" },
      ]}
      previewTitle="Expert workspace"
      previewItems={["Create profile", "List services", "Receive invites", "Deliver milestones"]}
    />
  );
}

export default ExpertsHeroSection;
