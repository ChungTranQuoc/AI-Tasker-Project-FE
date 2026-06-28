import ProjectsHeroSection from "@/components/public/projects/ProjectsHeroSection";
import ProjectsListSection from "@/components/public/projects/ProjectsListSection";
import ProjectsWorkflowSection from "@/components/public/projects/ProjectsWorkflowSection";

function ProjectsHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <ProjectsHeroSection />
      <ProjectsListSection />
      <ProjectsWorkflowSection />
    </div>
  );
}

export default ProjectsHomePage;
