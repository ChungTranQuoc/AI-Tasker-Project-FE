import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ProjectsHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="Projects"
      title="See how AI projects move from brief to handoff"
      description="Explore common AI project examples and the workflow that keeps proposals, chat, milestones, payment, and files connected."
      primaryAction={{ label: "Create account to start", href: registerPath }}
      secondaryAction={{ label: "Sign in to continue", href: loginPath }}
      imageUrl={publicHeroImages.projects}
      imageAlt="AI project planning"
      stats={[
        { value: "6", label: "Workflow stages" },
        { value: "Files", label: "Final deliverables" },
        { value: "Chat", label: "Context in project" },
      ]}
      previewTitle="Project lifecycle"
      previewItems={["Requirements", "Expert match", "Milestones", "Source files"]}
    />
  );
}

export default ProjectsHeroSection;
