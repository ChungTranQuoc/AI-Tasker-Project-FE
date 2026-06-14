import FAQSection from "@/components/public/sections/FAQSection";
import { pricingFaqs } from "@/data/public-pages/pricing";

function PricingFAQSection() {
  return <FAQSection items={pricingFaqs} />;
}

export default PricingFAQSection;

