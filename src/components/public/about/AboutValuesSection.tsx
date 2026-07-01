import ValueCard from "@/components/public/cards/ValueCard";
import { aboutValues } from "@/data/public-pages/about";

function AboutValuesSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {aboutValues.map((item) => (
          <ValueCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

export default AboutValuesSection;


