import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function ProjectsHeroSection() {
  return (
    <PageHero
      eyebrow="Projects"
      title="See how AI projects move from brief to handoff"
      description="Explore common AI project examples and the workflow that keeps proposals, chat, milestones, payment, and files connected."
      primaryAction={{ label: "Start a Project", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "Marketplace", href: ROUTES.MARKETPLACE_PAGE }}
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
