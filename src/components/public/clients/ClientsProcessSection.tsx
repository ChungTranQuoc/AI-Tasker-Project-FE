import ProcessSection from "@/components/public/sections/ProcessSection";
import { clientSteps } from "@/data/public-pages/clients";

function ClientsProcessSection() {
  return <ProcessSection title="Cách khách hàng sử dụng AITasker" steps={clientSteps} />;
}

export default ClientsProcessSection;

