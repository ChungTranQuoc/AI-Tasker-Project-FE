import PageHero from "@/components/public/common/PageHero";
import { publicHeroImages } from "@/data/public-pages/heroImages";
import { ROUTES } from "@/models/routePath";

function AboutHeroSection() {
  const registerPath = `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`;
  const loginPath = `${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`;

  return (
    <PageHero
      eyebrow="About AITasker"
      title="A better way to buy and deliver AI work"
      description="AITasker connects clients who need practical AI solutions with experts who can scope, build, manage, and hand off the work professionally."
      primaryAction={{ label: "Create account to join", href: registerPath }}
      secondaryAction={{ label: "Sign in to continue", href: loginPath }}
      imageUrl={publicHeroImages.about}
      imageAlt="AITasker collaboration"
      stats={[
        { value: "AI", label: "Specialized marketplace" },
        { value: "2", label: "Client and expert roles" },
        { value: "Trust", label: "Workflow-first platform" },
      ]}
      previewTitle="Platform mission"
      previewItems={["Clear briefs", "Verified profiles", "Project workspace", "Safer handoff"]}
    />
  );
}

export default AboutHeroSection;
