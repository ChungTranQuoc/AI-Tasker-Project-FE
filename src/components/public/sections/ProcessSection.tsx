import StepCard from "@/components/public/cards/StepCard";
import SectionHeader from "@/components/public/common/SectionHeader";

type StepItem = {
  title: string;
  description: string;
};

type ProcessSectionProps = {
  title: string;
  description?: string;
  steps: StepItem[];
};

function ProcessSection({ title, description, steps }: ProcessSectionProps) {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader eyebrow="Quy trình" title={title} description={description} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <StepCard key={step.title} step={String(index + 1)} {...step} />
        ))}
      </div>
    </section>
  );
}

export default ProcessSection;
