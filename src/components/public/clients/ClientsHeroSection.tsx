// ClientsHeroSection hiển thị phần hero của trang Clients.
import PublicHero from "@/components/public/PublicHero";
import { clientsPage } from "@/data/public/clients";

function ClientsHeroSection() {
  return <PublicHero {...clientsPage.hero} />;
}

export default ClientsHeroSection;
