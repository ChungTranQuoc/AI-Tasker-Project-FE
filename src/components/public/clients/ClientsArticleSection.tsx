// ClientsArticleSection hiển thị sidebar và nội dung chính của trang Clients.
import PublicArticleSection from "@/components/public/PublicArticleSection";
import { clientsPage } from "@/data/public/clients";

function ClientsArticleSection() {
  return (
    <PublicArticleSection
      sidebar={clientsPage.sidebar}
      article={clientsPage.article}
    />
  );
}

export default ClientsArticleSection;
