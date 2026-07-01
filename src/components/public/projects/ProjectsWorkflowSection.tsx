import { projectTrustPoints, projectWorkflowSteps } from "@/data/public-pages/projects";

function ProjectsWorkflowSection() {
  return (
    <>
      <section className="w-full px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="mx-auto max-w-3xl space-y-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Project workflow
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What happens inside an AI project?
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              AITasker projects are where clients and experts turn an AI idea into real work: requirements, invitations, proposals, chat, payment tracking, and final delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projectWorkflowSteps.map(({ title, description, icon: Icon }) => (
              <article
                key={title}
                className="rounded-2xl border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl border bg-muted text-foreground">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 lg:grid-cols-[0.35fr_0.65fr] lg:items-start">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Why it matters
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              More transparent for clients and experts
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              The project flow helps both sides know what is being built, who is responsible, and how the delivery should move forward.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {projectTrustPoints.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-2xl border bg-card p-6 shadow-sm">
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl border bg-muted text-foreground">
                  <Icon className="size-5" />
                </div>
                <h3 className="text-base font-bold text-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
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
