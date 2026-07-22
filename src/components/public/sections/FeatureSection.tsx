import type { LucideIcon } from "lucide-react";

import FeatureCard from "@/components/public/cards/FeatureCard";
import SectionHeader from "@/components/public/common/SectionHeader";

type FeatureItem = {
  title: string;
  description: string;
  icon?: LucideIcon;
  href?: string;
  action?: string;
};

type FeatureSectionProps = {
  title: string;
  description?: string;
  features: FeatureItem[];
};

function FeatureSection({ title, description, features }: FeatureSectionProps) {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader eyebrow="Vì sao hiệu quả" title={title} description={description} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}

export default FeatureSection;


