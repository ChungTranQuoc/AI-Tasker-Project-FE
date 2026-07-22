import PricingCard from "@/components/public/cards/PricingCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { pricingPlans } from "@/data/public-pages/pricing";

function PricingPlansSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Mô hình tin cậy"
        title="Minh bạch về giá là một phần của quy trình"
        description="Thay vì ẩn thông tin, trang công khai giải thích cách phạm vi, đề xuất, cột mốc và hóa đơn minh bạch hỗ trợ cả hai vai trò."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.name} {...plan} />
        ))}
      </div>
    </section>
  );
}

export default PricingPlansSection;
