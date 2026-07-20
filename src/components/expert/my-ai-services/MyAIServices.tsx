import { useMemo } from "react";
import { PlusCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  AIServiceEmpty,
  AIServiceError,
  AIServiceLoading,
} from "@/components/ai-services/AIServiceStates";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useMyAIServices } from "@/hooks/useMyAIServices";
import { ROUTES } from "@/models/routePath";

import MyAIServiceCard from "./MyAIServiceCard";

function MyAIServices() {
  const navigate = useNavigate();
  const {
    data: services = [],
    isLoading,
    isError,
    refetch,
  } = useMyAIServices();

  const stats = useMemo(() => {
    const open = services.filter(
      (service) => service.serviceStatus === "OPEN",
    ).length;
    const pending = services.filter(
      (service) => service.serviceStatus === "PENDING_REVIEW",
    ).length;
    const rejected = services.filter(
      (service) => service.serviceStatus === "REJECTED",
    ).length;
    const filesReady = services.filter((service) =>
      Boolean(service.serviceFileResponse?.productFile),
    ).length;

    return [
      {
        label: "Total services",
        value: services.length,
        hint: "Your AI service inventory",
      },
      {
        label: "Open",
        value: open,
        hint: "Visible in marketplace",
      },
      {
        label: "Pending review",
        value: pending,
        hint: "Waiting for admin",
      },
      {
        label: "Rejected",
        value: rejected,
        hint: "Needs resubmission",
      },
      {
        label: "Product files",
        value: filesReady,
        hint: "Ready for delivery",
      },
    ];
  }, [services]);

  const handleCreateService = () => {
    navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.CREATEAISERVICE}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My AI Services</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage services, visibility, demo files, and marketplace readiness.
          </p>
        </div>

        <Button type="button" onClick={handleCreateService}>
          <PlusCircle className="size-4" />
          Create Service
        </Button>
      </div>

      {!isLoading && !isError && services.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => (
            <Card key={stat.label} className="rounded-md border bg-card p-4">
              <p className="text-xs font-semibold uppercase text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-bold text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.hint}
              </p>
            </Card>
          ))}
        </div>
      )}

      {isLoading ? (
        <AIServiceLoading />
      ) : isError ? (
        <AIServiceError onRetry={refetch} />
      ) : services.length === 0 ? (
        <AIServiceEmpty scope="mine" />
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <MyAIServiceCard key={service.serviceId} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAIServices;
