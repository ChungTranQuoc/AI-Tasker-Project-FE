import FeatureSection from "@/components/public/sections/FeatureSection";
import { clientFeatures } from "@/data/public-pages/clients";

function ClientsFeaturesSection() {
  return <FeatureSection title="Built for AI project buyers" features={clientFeatures} />;
}

export default ClientsFeaturesSection;

