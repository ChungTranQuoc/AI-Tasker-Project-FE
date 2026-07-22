import { CheckCircle2, XCircle } from "lucide-react";

import SectionHeader from "@/components/public/common/SectionHeader";
import { newWayItems, oldWayItems } from "@/data/public-pages/landing";

type ComparisonShowcaseSectionProps = {
  title?: string;
  description?: string;
  oldTitle?: string;
  newTitle?: string;
};

function ComparisonShowcaseSection({
  title = "Tại sao phải chờ đợi những cam kết mơ hồ?",
  description = "AITasker giúp quy trình bàn giao dịch vụ AI rõ ràng hơn trước khi bắt đầu và dễ theo dõi hơn trong quá trình thực hiện.",
  oldTitle = "Quy trình thuê ngoài thông thường",
  newTitle = "Quy trình AI-Tasker",
}: ComparisonShowcaseSectionProps) {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader eyebrow="Cách cũ và cách mới" title={title} description={description} />

      <div className="grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
        <div className="rounded-md border border-border bg-card p-6 shadow-sm">
          <div className="mb-5 inline-flex rounded-full border border-red-200 bg-red-50 px-3 py-1 text-sm font-black text-red-700">
            {oldTitle}
          </div>
          <ul className="space-y-4">
            {oldWayItems.map((item) => (
              <li key={item} className="flex gap-3 text-sm font-semibold leading-6 text-muted-foreground">
                <XCircle className="mt-0.5 size-4 shrink-0 text-red-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden items-center justify-center lg:flex">
          <div className="flex size-14 items-center justify-center rounded-full bg-[#070A12] text-sm font-black text-white shadow-[0_18px_40px_rgb(15_23_42/0.18)]">
            SO VỚI
          </div>
        </div>

        <div className="rounded-md border border-[#FF8A00]/30 bg-[#FFF7ED] p-6 shadow-sm">
          <div className="mb-5 inline-flex rounded-full border border-[#FDBA74] bg-white px-3 py-1 text-sm font-black text-[#EA580C]">
            {newTitle}
          </div>
          <ul className="space-y-4">
            {newWayItems.map((item) => (
              <li key={item} className="flex gap-3 text-sm font-semibold leading-6 text-muted-foreground">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ComparisonShowcaseSection;
