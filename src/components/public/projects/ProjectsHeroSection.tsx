// ProjectsHeroSection hiển thị phần hero của trang Projects.
import PublicHero from "@/components/public/PublicHero";
import { projectsPage } from "@/data/public/projects";

function ProjectsHeroSection() {
  return <PublicHero {...projectsPage.hero} />;
}

export default ProjectsHeroSection;
