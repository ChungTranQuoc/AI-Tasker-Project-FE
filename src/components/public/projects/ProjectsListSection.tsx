import ProjectCard from "@/components/public/cards/ProjectCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { projectExamples } from "@/data/public-pages/projects";

function ProjectsListSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Ví dụ"
        title="Ví dụ dự án AI khách hàng dễ hiểu"
        description="Các ví dụ thể hiện kết quả, phạm vi và công việc chuyên gia có thể phát triển thành yêu cầu dự án thực tế."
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
