import { CheckCircle2 } from "lucide-react";

const missionPoints = [
  "Giúp yêu cầu dự án AI dễ trình bày hơn.",
  "Giúp khách hàng so sánh năng lực chuyên gia với thông tin rõ ràng hơn.",
  "Giúp quá trình thực hiện dự án dễ theo dõi từ khi bắt đầu đến lúc bàn giao.",
];

type MissionSectionProps = {
  title: string;
  description: string;
};

function MissionSection({ title, description }: MissionSectionProps) {
  return (
    <section data-public-surface="fixed" className="w-full bg-[#070A12] px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:items-start">
        <div>
          <p className="mb-3 inline-flex rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-[#FFB454]">
            Sứ mệnh
          </p>
          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-base font-medium leading-7 text-white/70">
            {description}
          </p>
        </div>

        <div className="grid gap-4">
          {missionPoints.map((point) => (
            <div
              key={point}
              className="flex items-start gap-4 rounded-md border border-white/10 bg-white/[0.08] p-5"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-emerald-400/25 bg-emerald-400/10 text-emerald-200">
                <CheckCircle2 className="size-5" />
              </div>
              <p className="pt-2 text-sm font-semibold leading-6 text-white/90">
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
