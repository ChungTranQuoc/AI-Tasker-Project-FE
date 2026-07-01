import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useMyPurchasedAIServices } from "@/hooks/useMyPurchasedAIServices";
import { useMyProjects } from "@/hooks/useMyProjects";
import { ROUTES } from "@/models/routePath";
import type { ClientServiceResponse } from "@/types/aiService.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";

import MyServicesTabs from "./components/MyServicesTabs";
import CompletedProjectsSection from "./components/completed-projects/CompletedProjectsSection";
import PurchasedServiceDetailDialog from "./components/purchased-services/PurchasedServiceDetailDialog";
import PurchasedServicesSection from "./components/purchased-services/PurchasedServicesSection";
import type { MyServicesTab } from "./types";
import { isCompletedProject } from "./utils";

const MyPurchasedServices = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<MyServicesTab>("ai-services");
  const [selectedService, setSelectedService] =
    useState<ClientServiceResponse | null>(null);

  const purchasedServicesQuery = useMyPurchasedAIServices();
  const projectsQuery = useMyProjects("", activeTab === "completed-projects");

  const purchasedServices = purchasedServicesQuery.data ?? [];
  const completedProjects = useMemo(
    () =>
      [...(projectsQuery.data ?? [])]
        .filter(isCompletedProject)
        .sort((a, b) => {
          const left = new Date(a.completedAt ?? a.updateAt ?? 0).getTime();
          const right = new Date(b.completedAt ?? b.updateAt ?? 0).getTime();
          return right - left;
        }),
    [projectsQuery.data],
  );

  const handleOpenWorkspace = (project: ProjectCardType) => {
    if (!project.projectId) return;

    navigate(
      ROUTES.CLIENT_PAGE +
        "/" +
        ROUTES.PROJECTS_DASHBOARD +
        "/" +
        project.projectId +
        "/workspace",
      { state: { project } },
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Services</h1>
        <p className="mt-1 text-muted-foreground">
          Access purchased AI services and completed project deliverables.
        </p>
      </div>

      <MyServicesTabs
        activeTab={activeTab}
        completedProjectCount={completedProjects.length}
        onTabChange={setActiveTab}
        purchasedServiceCount={purchasedServices.length}
      />

      {activeTab === "ai-services" ? (
        <PurchasedServicesSection
          services={purchasedServices}
          isLoading={purchasedServicesQuery.isLoading}
          isError={purchasedServicesQuery.isError}
          onRetry={() => {
            void purchasedServicesQuery.refetch();
          }}
          onSelectService={setSelectedService}
        />
      ) : (
        <CompletedProjectsSection
          projects={completedProjects}
          isLoading={projectsQuery.isLoading}
          isError={projectsQuery.isError}
          onRetry={() => {
            void projectsQuery.refetch();
          }}
          onOpenWorkspace={handleOpenWorkspace}
        />
      )}

      <PurchasedServiceDetailDialog
        item={selectedService}
        open={Boolean(selectedService)}
        onOpenChange={(open) => {
          if (!open) setSelectedService(null);
        }}
      />
    </div>
  );
};

export default MyPurchasedServices;
