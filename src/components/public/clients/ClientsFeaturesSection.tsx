import FeatureSection from "@/components/public/sections/FeatureSection";
import { clientFeatures } from "@/data/public-pages/clients";

function ClientsFeaturesSection() {
  return <FeatureSection title="Dành cho khách hàng có dự án AI" features={clientFeatures} />;
}

export default ClientsFeaturesSection;

