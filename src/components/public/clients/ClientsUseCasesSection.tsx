import UseCaseCard from "@/components/public/cards/UseCaseCard";
import SectionHeader from "@/components/public/common/SectionHeader";
import { clientUseCases } from "@/data/public-pages/clients";

function ClientsUseCasesSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <SectionHeader
        eyebrow="Trường hợp sử dụng"
        title="Những kết quả AI khách hàng thường tìm kiếm"
        description="Các ví dụ này giúp trang khách hàng trở nên thiết thực và cụ thể hơn."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {clientUseCases.map((item) => (
          <UseCaseCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

export default ClientsUseCasesSection;
