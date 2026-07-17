import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ExpertsHeroSection() {
  return (
    <PageHero
      eyebrow="For Experts"
      title="Turn AI skills into project-ready services"
      description="Build a stronger expert profile, package your AI services, receive invitations, and manage client work with milestones."
      primaryAction={{ label: "Start as Expert", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "View Projects", href: ROUTES.PROJECTS_PAGE }}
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
