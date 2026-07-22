import ProcessSection from "@/components/public/sections/ProcessSection";
import { expertSteps } from "@/data/public-pages/experts";

function ExpertsProcessSection() {
  return <ProcessSection title="Cách chuyên gia tham gia" steps={expertSteps} />;
}

export default ExpertsProcessSection;

