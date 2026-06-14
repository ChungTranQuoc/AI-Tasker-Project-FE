import ProcessSection from "@/components/public/sections/ProcessSection";
import { expertSteps } from "@/data/public-pages/experts";

function ExpertsProcessSection() {
  return <ProcessSection title="How experts join" steps={expertSteps} />;
}

export default ExpertsProcessSection;

