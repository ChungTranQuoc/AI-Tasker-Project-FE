import UseCaseCard from "@/components/public/cards/UseCaseCard";
import { clientUseCases } from "@/data/public-pages/clients";

function ClientsUseCasesSection() {
  return (
    <section className="w-full bg-muted-section/70 px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {clientUseCases.map((item) => (
          <UseCaseCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}

export default ClientsUseCasesSection;


