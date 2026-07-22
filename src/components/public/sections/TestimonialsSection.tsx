import { Star } from "lucide-react";

import SectionHeader from "@/components/public/common/SectionHeader";
import { testimonials } from "@/data/public-pages/landing";

function TestimonialsSection() {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Đánh giá"
        title="Nền tảng rõ ràng hơn từ góc nhìn của hai bên"
        description="Nội dung công khai giúp khách hàng và chuyên gia tin tưởng quy trình ngay cả trước khi đăng nhập."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article
            key={`${item.name}-${item.task}`}
            className="rounded-md border border-border bg-card p-6 shadow-sm"
          >
            <div className="mb-5 flex gap-1 text-[#FF8A00]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="size-4 fill-current" />
              ))}
            </div>

            <p className="text-base font-semibold leading-7 text-foreground">
              "{item.quote}"
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-[#070A12] text-sm font-black text-white">
                {item.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div>
                <p className="font-black text-foreground">{item.name}</p>
                <p className="text-sm font-semibold text-muted-foreground">
                  {item.role} - {item.task}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default TestimonialsSection;
