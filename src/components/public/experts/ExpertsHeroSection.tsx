import ExpertCategoryCard from "@/components/public/cards/ExpertCategoryCard";
import PageHero from "@/components/public/common/PageHero";
import { expertCategories } from "@/data/public-pages/experts";
import { ROUTES } from "@/models/routePath";

function ExpertsHeroSection() {
  return (
    <PageHero
      eyebrow="For Experts"
      title="Turn your AI skills into real projects"
      description="Create a profile, offer AI services, and receive project opportunities from clients."
      primaryAction={{ label: "Start as Expert", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "View Projects", href: ROUTES.PROJECTS_PAGE }}
    >
      <div className="grid gap-4">
        {expertCategories.map((item) => (
          <ExpertCategoryCard key={item.title} {...item} />
        ))}
      </div>
    </PageHero>
  );
}

export default ExpertsHeroSection;

