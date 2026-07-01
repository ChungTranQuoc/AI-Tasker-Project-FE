import ProjectCard from "@/components/public/cards/ProjectCard";
import { projectExamples } from "@/data/public-pages/projects";

function ProjectsListSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {projectExamples.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsListSection;


