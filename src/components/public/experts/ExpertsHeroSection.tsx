// ExpertsHeroSection hiển thị phần hero của trang Experts.
import PublicHero from "@/components/public/PublicHero";
import { expertsPage } from "@/data/public/experts";

function ExpertsHeroSection() {
  return <PublicHero {...expertsPage.hero} />;
}

export default ExpertsHeroSection;
