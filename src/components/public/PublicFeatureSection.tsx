// PublicFeatureSection hiển thị nhóm thẻ chức năng/nội dung của trang public.
import InfoCard from "@/components/public/InfoCard";
import type { FeatureSectionData } from "@/data/public/types";

type PublicFeatureSectionProps = {
  features: FeatureSectionData;
};

function PublicFeatureSection({ features }: PublicFeatureSectionProps) {
  return (
    <section className="w-full bg-background px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="mx-auto mb-12 max-w-3xl text-center">
        <h2 className="text-4xl font-bold text-foreground">{features.title}</h2>
        {features.description ? <p className="mt-4 text-base text-muted-foreground">{features.description}</p> : null}
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {features.cards.map((card) => (
          <InfoCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}

export default PublicFeatureSection;
