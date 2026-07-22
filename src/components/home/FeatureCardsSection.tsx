import FeatureCard from "@/components/public/cards/FeatureCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { trustHighlights } from "@/data/public-pages/landing";

function FeatureCardsSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Vì sao chọn AITasker"
        title="Được thiết kế xoay quanh năng lực, phạm vi và bàn giao"
        description="Các trang công khai giải thích rõ vì sao quy trình này khác với một bảng việc làm tự do thông thường."
      />

      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {trustHighlights.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}

export default FeatureCardsSection;
