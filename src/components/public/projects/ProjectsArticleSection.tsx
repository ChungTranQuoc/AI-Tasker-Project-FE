// ProjectsArticleSection hiển thị sidebar và nội dung chính của trang Projects.
import PublicArticleSection from "@/components/public/PublicArticleSection";
import { projectsPage } from "@/data/public/projects";

function ProjectsArticleSection() {
  return (
    <PublicArticleSection
      sidebar={projectsPage.sidebar}
      article={projectsPage.article}
    />
  );
}

export default ProjectsArticleSection;
