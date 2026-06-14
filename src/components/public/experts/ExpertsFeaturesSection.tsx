import FeatureSection from "@/components/public/sections/FeatureSection";
import { expertFeatures } from "@/data/public-pages/experts";

function ExpertsFeaturesSection() {
  return <FeatureSection title="Grow your AI service profile" features={expertFeatures} />;
}

export default ExpertsFeaturesSection;

