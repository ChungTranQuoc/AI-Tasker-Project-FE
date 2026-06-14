import ProjectsHeroSection from "@/components/public/projects/ProjectsHeroSection";
import ProjectsListSection from "@/components/public/projects/ProjectsListSection";

function ProjectsHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <ProjectsHeroSection />
      <ProjectsListSection />
    </div>
  );
}

export default ProjectsHomePage;
