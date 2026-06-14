import ClientsFeaturesSection from "@/components/public/clients/ClientsFeaturesSection";
import ClientsHeroSection from "@/components/public/clients/ClientsHeroSection";
import ClientsProcessSection from "@/components/public/clients/ClientsProcessSection";
import ClientsUseCasesSection from "@/components/public/clients/ClientsUseCasesSection";

function ClientsHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <ClientsHeroSection />
      <ClientsFeaturesSection />
      <ClientsProcessSection />
      <ClientsUseCasesSection />
    </div>
  );
}

export default ClientsHomePage;
