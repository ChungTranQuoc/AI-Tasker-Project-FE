// ExpertsFeatureSection hiển thị nhóm thẻ chức năng/nội dung của trang Experts.
import PublicFeatureSection from "@/components/public/PublicFeatureSection";
import { expertsPage } from "@/data/public/experts";

function ExpertsFeatureSection() {
  return <PublicFeatureSection features={expertsPage.features} />;
}

export default ExpertsFeatureSection;
