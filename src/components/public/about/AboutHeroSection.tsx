// AboutHeroSection hiển thị phần hero của trang About.
import PublicHero from "@/components/public/PublicHero";
import { aboutPage } from "@/data/public/about";

function AboutHeroSection() {
  return <PublicHero {...aboutPage.hero} />;
}

export default AboutHeroSection;
