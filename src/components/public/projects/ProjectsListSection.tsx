import ProjectCard from "@/components/public/cards/ProjectCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { projectExamples } from "@/data/public-pages/projects";

function ProjectsListSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Examples"
        title="AI project examples clients can actually understand"
        description="These examples show the type of outcome, scope, and expert work that can become a real project brief."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {projectExamples.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsListSection;
