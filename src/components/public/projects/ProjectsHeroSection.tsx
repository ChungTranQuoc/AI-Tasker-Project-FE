import PageHero from "@/components/public/common/PageHero";
import TagBadge from "@/components/public/common/TagBadge";
import FilterTabs from "@/components/public/sections/FilterTabs";
import { ROUTES } from "@/models/routePath";

function ProjectsHeroSection() {
  return (
    <PageHero
      eyebrow="Projects"
      title="Explore AI project examples"
      description="Review common AI project ideas that clients can post and experts can build."
      primaryAction={{ label: "Start a Project", href: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}` }}
      secondaryAction={{ label: "Marketplace", href: ROUTES.MARKETPLACE_PAGE }}
    >
      <div className="flex flex-col gap-6">
        <FilterTabs items={["All", "Chatbot", "Automation", "Analytics"]} />
        <div className="flex flex-wrap gap-2">
          {["AI", "Automation", "Chatbot", "OCR", "Analytics"].map((tag) => (
            <TagBadge key={tag} label={tag} />
          ))}
        </div>
      </div>
    </PageHero>
  );
}

export default ProjectsHeroSection;
