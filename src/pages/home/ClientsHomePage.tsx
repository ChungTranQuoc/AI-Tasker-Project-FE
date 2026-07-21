import CTASection from "@/components/public/common/CTASection";
import ClientsFeaturesSection from "@/components/public/clients/ClientsFeaturesSection";
import ClientsHeroSection from "@/components/public/clients/ClientsHeroSection";
import ClientsProcessSection from "@/components/public/clients/ClientsProcessSection";
import ClientsUseCasesSection from "@/components/public/clients/ClientsUseCasesSection";
import ComparisonShowcaseSection from "@/components/public/sections/ComparisonShowcaseSection";
import FAQSection from "@/components/public/sections/FAQSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function ClientsHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <ClientsHeroSection />
      <ClientsFeaturesSection />
      <ClientsProcessSection />
      <ClientsUseCasesSection />
      <ComparisonShowcaseSection
        title="Client work feels safer when the scope is visible"
        description="Clients should understand the plan, price, and delivery steps before committing to an expert."
      />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Post your AI project with a clearer brief"
        description="Start from the client flow and invite experts into a structured project workspace."
        actionLabel="Create client account"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default ClientsHomePage;
