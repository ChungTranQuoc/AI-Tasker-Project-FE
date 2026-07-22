import ValueCard from "@/components/public/cards/ValueCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { aboutValues } from "@/data/public-pages/about";

function AboutValuesSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Giá trị"
        title="Trải nghiệm nền tảng hướng tới"
        description="Sự an toàn, minh bạch và kết quả AI thực tế cần được thể hiện trước khi người dùng vào bảng điều khiển."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {aboutValues.map((item) => (
          <ValueCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

export default AboutValuesSection;
