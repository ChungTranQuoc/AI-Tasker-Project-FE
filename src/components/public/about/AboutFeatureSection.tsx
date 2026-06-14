// AboutFeatureSection hiển thị nhóm thẻ chức năng/nội dung của trang About.
import PublicFeatureSection from "@/components/public/PublicFeatureSection";
import { aboutPage } from "@/data/public/about";

function AboutFeatureSection() {
  return <PublicFeatureSection features={aboutPage.features} />;
}

export default AboutFeatureSection;
