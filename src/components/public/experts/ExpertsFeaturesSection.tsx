import FeatureSection from "@/components/public/sections/FeatureSection";
import { expertFeatures } from "@/data/public-pages/experts";

function ExpertsFeaturesSection() {
  return <FeatureSection title="Phát triển hồ sơ dịch vụ AI của bạn" features={expertFeatures} />;
}

export default ExpertsFeaturesSection;

