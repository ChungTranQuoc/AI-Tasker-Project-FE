import SectionHeader from "@/components/public/common/SectionHeader";
import { projectTrustPoints, projectWorkflowSteps } from "@/data/public-pages/projects";

function ProjectsWorkflowSection() {
  return (
    <>
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
        <SectionHeader
          eyebrow="Quy trình dự án"
          title="Điều gì diễn ra trong một dự án AI?"
          description="Dự án trên AITasker là nơi khách hàng và chuyên gia biến ý tưởng AI thành công việc thực tế: yêu cầu, lời mời, đề xuất, trao đổi, theo dõi thanh toán và bàn giao cuối cùng."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projectWorkflowSteps.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-md border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-[0_18px_44px_rgb(15_23_42/0.1)]"
            >
              <div className="mb-5 flex size-11 items-center justify-center rounded-md border border-primary/15 bg-primary/10 text-primary">
                <Icon className="size-5" />
              </div>
              <h3 className="text-lg font-black tracking-tight text-foreground">
                {title}
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-muted-foreground">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-[0.36fr_0.64fr] lg:items-start">
          <div>
            <div className="mb-3 inline-flex rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-primary">
              Vì sao điều này quan trọng
            </div>
            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Minh bạch hơn cho khách hàng và chuyên gia
            </h2>
            <p className="mt-4 text-base font-medium leading-7 text-muted-foreground">
              Quy trình dự án giúp hai bên biết sản phẩm đang được xây dựng, ai chịu trách nhiệm và việc bàn giao cần tiến triển thế nào.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {projectTrustPoints.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-md border border-border bg-card p-6 shadow-sm"
              >
                <div className="mb-5 flex size-11 items-center justify-center rounded-md border border-[#FF8A00]/20 bg-[#FFF7ED] text-[#EA580C]">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-base font-black text-foreground">{title}</h3>
                <p className="mt-3 text-sm font-medium leading-6 text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProjectsWorkflowSection;
