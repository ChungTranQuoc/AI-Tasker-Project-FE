import ClientsArticleSection from "@/components/public/clients/ClientsArticleSection";
import ClientsFeatureSection from "@/components/public/clients/ClientsFeatureSection";
import ClientsHeroSection from "@/components/public/clients/ClientsHeroSection";

function ClientsHomePage() {
  return (
    <div className="w-full overflow-hidden bg-background">
      <ClientsHeroSection />
      <ClientsArticleSection />
      <ClientsFeatureSection />
    </div>
  );
}

export default ClientsHomePage;
