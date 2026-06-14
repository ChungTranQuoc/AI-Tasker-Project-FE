import { CheckCircle2 } from "lucide-react";

const missionPoints = [
  "Make AI project requirements easier to explain.",
  "Help clients compare expert work with clearer context.",
  "Keep project delivery easier to follow from start to handoff.",
];

type MissionSectionProps = {
  title: string;
  description: string;
};

function MissionSection({ title, description }: MissionSectionProps) {
  return (
    <section className="w-full bg-muted/40 px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
        <div>
          <p className="mb-3 text-sm font-bold uppercase text-muted-foreground">
            Mission
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="grid gap-4">
          {missionPoints.map((point) => (
            <div key={point} className="flex items-start gap-4 rounded-lg border bg-background p-5">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-muted text-foreground">
                <CheckCircle2 className="size-5" />
              </div>
              <p className="pt-2 text-sm font-medium leading-6 text-foreground">
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MissionSection;
