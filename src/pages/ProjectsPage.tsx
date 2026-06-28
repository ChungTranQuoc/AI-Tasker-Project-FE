import ClientProjectInvitationsDashboard from "@/components/projects/ClientProjectInvitationsDashboard";
import ProjectsDashboard from "@/components/projects/ProjectsDashboard";
import { ROUTES } from "@/models/routePath";
import { useLocation } from "react-router-dom";

function ProjectsPage() {
  const { pathname } = useLocation();

  if (pathname.startsWith(ROUTES.CLIENT_PAGE)) {
    return <ClientProjectInvitationsDashboard />;
  }

  return <ProjectsDashboard />;
}

export default ProjectsPage;