// ExpertsArticleSection hiển thị sidebar và nội dung chính của trang Experts.
import PublicArticleSection from "@/components/public/PublicArticleSection";
import { expertsPage } from "@/data/public/experts";

function ExpertsArticleSection() {
  return (
    <PublicArticleSection
      sidebar={expertsPage.sidebar}
      article={expertsPage.article}
    />
  );
}

export default ExpertsArticleSection;
