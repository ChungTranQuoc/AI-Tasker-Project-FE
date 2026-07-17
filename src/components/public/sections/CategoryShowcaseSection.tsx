import { Link } from "react-router-dom";

import SectionHeader from "@/components/public/common/SectionHeader";
import { publicCategoryLinks } from "@/data/public-pages/landing";

type CategoryShowcaseSectionProps = {
  title?: string;
  description?: string;
};

function CategoryShowcaseSection({
  title = "Explore AI work by outcome",
  description = "Start from the type of AI product you want to build, then turn it into a client-ready project brief.",
}: CategoryShowcaseSectionProps) {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader eyebrow="Categories" title={title} description={description} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {publicCategoryLinks.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.label}
              to={item.href}
              className="group flex items-center justify-between gap-4 rounded-md border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#FF8A00]/35 hover:shadow-[0_16px_42px_rgb(15_23_42/0.1)]"
            >
              <div className="flex min-w-0 items-center gap-4">
                {Icon ? (
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-md border border-primary/15 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                ) : null}
                <span className="truncate text-base font-black text-foreground">
                  {item.label}
                </span>
              </div>
              <span className="text-sm font-black text-[#EA580C] transition-transform group-hover:translate-x-1">
                View
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default CategoryShowcaseSection;
