import CTASection from "@/components/public/common/CTASection";
import ExpertsFeaturesSection from "@/components/public/experts/ExpertsFeaturesSection";
import ExpertsHeroSection from "@/components/public/experts/ExpertsHeroSection";
import ExpertsProcessSection from "@/components/public/experts/ExpertsProcessSection";
import CategoryShowcaseSection from "@/components/public/sections/CategoryShowcaseSection";
import FAQSection from "@/components/public/sections/FAQSection";
import TestimonialsSection from "@/components/public/sections/TestimonialsSection";
import { publicFaqs } from "@/data/public-pages/landing";
import { ROUTES } from "@/models/routePath";

function ExpertsHomePage() {
  return (
    <div className="public-page w-full overflow-hidden bg-background">
      <ExpertsHeroSection />
      <ExpertsFeaturesSection />
      <CategoryShowcaseSection
        title="Expertise clients already know how to search for"
        description="Show your skills in the AI categories clients understand: chatbot, automation, data, OCR, prompt systems, and consulting."
      />
      <ExpertsProcessSection />
      <TestimonialsSection />
      <FAQSection items={publicFaqs} />
      <CTASection
        title="Package your AI skills into a professional profile"
        description="Create an expert account and prepare services clients can understand and compare."
        actionLabel="Create expert account"
        actionHref={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}
      />
    </div>
  );
}

export default ExpertsHomePage;
