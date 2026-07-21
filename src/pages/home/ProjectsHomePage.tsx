import CTASection from "@/components/public/common/CTASection";
import ProjectsHeroSection from "@/components/public/projects/ProjectsHeroSection";
import ProjectsListSection from "@/components/public/projects/ProjectsListSection";
import ProjectsWorkflowSection from "@/components/public/projects/ProjectsWorkflowSection";
import ComparisonShowcaseSection from "@/components/public/sections/ComparisonShowcaseSection";
import StatsBandSection from "@/components/public/sections/StatsBandSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { proofStats } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function ProjectsHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <ProjectsHeroSection />
      <StatsBandSection stats={proofStats} />
      <ProjectsListSection />
      <ProjectsWorkflowSection />
      <ComparisonShowcaseSection
        title="A project should not lose its context after matching"
        description="The best public page promise is simple: requirements, expert plan, payment status, chat, and files stay together."
      />
      <TestimonialsSection />
      <CTASection
        title="Have an AI workflow you want built?"
        description="Start a project and use the platform flow to keep scope, milestones, and delivery organized."
        actionLabel="Create account to start"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default ProjectsHomePage;
