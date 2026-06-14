// ProjectsFeatureSection hiển thị nhóm thẻ chức năng/nội dung của trang Projects.
import PublicFeatureSection from "@/components/public/PublicFeatureSection";
import { projectsPage } from "@/data/public/projects";

function ProjectsFeatureSection() {
  return <PublicFeatureSection features={projectsPage.features} />;
}

export default ProjectsFeatureSection;
