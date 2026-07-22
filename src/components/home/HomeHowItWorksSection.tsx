import SectionHeader from "@/components/public/common/SectionHeader";
import { homeSteps } from "@/data/public-pages/landing";

function HomeHowItWorksSection() {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Cách hoạt động"
        title="Ba bước từ ý tưởng đến sản phẩm AI được bàn giao"
        description="Khách hàng có quy trình mua rõ ràng hơn. Chuyên gia có đầy đủ bối cảnh trước khi cam kết bàn giao."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {homeSteps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              key={step.title}
              className="relative overflow-hidden rounded-md border border-border bg-card p-6 shadow-sm"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex size-12 items-center justify-center rounded-md bg-[#070A12] text-white">
                  <Icon className="size-5" />
                </div>
                <span className="text-5xl font-black leading-none text-primary/10">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="mb-4 inline-flex rounded-full border border-[#FDBA74] bg-[#FFF7ED] px-3 py-1 text-xs font-black text-[#EA580C]">
                {step.meta}
              </div>

              <h3 className="text-xl font-black tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-muted-foreground">
                {step.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default HomeHowItWorksSection;
