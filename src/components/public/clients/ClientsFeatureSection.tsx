// ClientsFeatureSection hiển thị nhóm thẻ chức năng/nội dung của trang Clients.
import PublicFeatureSection from "@/components/public/PublicFeatureSection";
import { clientsPage } from "@/data/public/clients";

function ClientsFeatureSection() {
  return <PublicFeatureSection features={clientsPage.features} />;
}

export default ClientsFeatureSection;
