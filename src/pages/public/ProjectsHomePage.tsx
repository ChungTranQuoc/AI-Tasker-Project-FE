import ProjectsArticleSection from "@/components/public/projects/ProjectsArticleSection";
import ProjectsFeatureSection from "@/components/public/projects/ProjectsFeatureSection";
import ProjectsHeroSection from "@/components/public/projects/ProjectsHeroSection";

function ProjectsHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <ProjectsHeroSection />
      <ProjectsArticleSection />
      <ProjectsFeatureSection />
    </div>
  );
}

export default ProjectsHomePage;
