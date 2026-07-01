import { useMemo, useState } from "react";
import { useQueries } from "@tanstack/react-query";
import {
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  FileText,
  FolderCheck,
  PlayCircle,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import {
  AIServiceError,
  AIServiceLoading,
} from "@/components/ai-services/AIServiceStates";
import { stepLabels } from "@/components/projects/workspace/workspaceConstants";
import { getFileUrl } from "@/components/projects/workspace/workspaceHelpers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { useMyPurchasedAIServices } from "@/hooks/useMyPurchasedAIServices";
import { useMyProjects } from "@/hooks/useMyProjects";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/models/routePath";
import { projectApi } from "@/services/projectApi";
import type { ClientServiceResponse } from "@/types/aiService.type";
import type {
  ProjectCard as ProjectCardType,
  ProjectDeliverable,
} from "@/types/project.type";

type MyServicesTab = "ai-services" | "completed-projects";

const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const formatMoney = (value?: number | null) => {
  if (value == null) return "N/A";

  return value.toLocaleString("vi-VN") + " VND";
};

const formatStatus = (value?: string | null) =>
  value ? value.replaceAll("_", " ") : "N/A";

const getPurchasedDescription = (item: ClientServiceResponse) =>
  item.description ??
  item.serviceDescription ??
  item.expertService?.serviceDescription ??
  null;

const getPurchasedProductFile = (item: ClientServiceResponse) =>
  item.serviceFile ??
  item.serviceFileResponse?.productFile ??
  item.expertService?.serviceFileResponse?.productFile ??
  null;

const getPurchasedInstructionFile = (item: ClientServiceResponse) =>
  item.instructionFile ??
  item.serviceFileResponse?.fileContent ??
  item.expertService?.serviceFileResponse?.fileContent ??
  null;

const getPurchasedVideoDemo = (item: ClientServiceResponse) =>
  item.videoDemo ?? item.expertService?.videoDemo ?? null;

const getPurchasedServiceType = (item: ClientServiceResponse) =>
  item.serviceType ??
  item.category?.categoryName ??
  item.expertService?.category?.categoryName ??
  null;

const isCompletedProject = (project: ProjectCardType) =>
  project.workflowStatus === "COMPLETED" ||
  project.projectStatus === "COMPLETED" ||
  project.milestoneStatus === "COMPLETED" ||
  Boolean(project.completedAt);

const DownloadButton = ({
  href,
  icon: Icon,
  label,
  className,
}: {
  href?: string | null;
  icon: LucideIcon;
  label: string;
  className?: string;
}) => {
  const downloadHref = getFileUrl(href);

  if (downloadHref) {
    return (
      <Button
        type="button"
        variant="outline"
        className={cn("min-w-0 justify-start", className)}
        asChild
      >
        <a href={downloadHref} target="_blank" rel="noreferrer" title={label}>
          <Icon className="size-4" />
          <span className="truncate">{label}</span>
          <ExternalLink className="size-3" />
        </a>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      className={cn("min-w-0 justify-start", className)}
      disabled
    >
      <Icon className="size-4" />
      <span className="truncate">{label}</span>
    </Button>
  );
};

const DetailMeta = ({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) => (
  <div className="rounded-lg border bg-background p-3">
    <p className="text-xs font-semibold uppercase text-muted-foreground">
      {label}
    </p>
    <p className="mt-1 truncate text-sm font-semibold text-foreground">
      {value || "N/A"}
    </p>
  </div>
);

const PurchasedServiceCard = ({
  item,
  onViewDetail,
}: {
  item: ClientServiceResponse;
  onViewDetail: () => void;
}) => {
  const description = getPurchasedDescription(item);
  const productFile = getPurchasedProductFile(item);
  const serviceType = getPurchasedServiceType(item);

  return (
    <Card className="rounded-lg border bg-background shadow-none">
      <CardContent className="space-y-4 p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-foreground">
                {item.serviceName}
              </h2>
              {serviceType ? (
                <Badge variant="secondary">{serviceType}</Badge>
              ) : null}
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              Purchased {formatDate(item.receivedAt ?? item.createdAt)}
            </p>
          </div>
          {item.invoiceId ? (
            <Badge variant="outline">Invoice #{item.invoiceId}</Badge>
          ) : null}
        </div>

        {description ? (
          <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-2 border-t pt-4">
          <Button type="button" variant="outline" onClick={onViewDetail}>
            <Eye className="size-4" />
            View detail
          </Button>
          <DownloadButton
            href={productFile}
            icon={Download}
            label="Download product"
          />
        </div>
      </CardContent>
    </Card>
  );
};

const PurchasedServiceDetailDialog = ({
  item,
  open,
  onOpenChange,
}: {
  item: ClientServiceResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  if (!item) return null;

  const description = getPurchasedDescription(item);
  const instructionFile = getPurchasedInstructionFile(item);
  const productFile = getPurchasedProductFile(item);
  const serviceType = getPurchasedServiceType(item);
  const videoDemo = getPurchasedVideoDemo(item);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{item.serviceName}</DialogTitle>
          <DialogDescription>
            Purchased {formatDate(item.receivedAt ?? item.createdAt)}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <DetailMeta label="Type" value={serviceType} />
            <DetailMeta
              label="Invoice"
              value={item.invoiceId ? "#" + item.invoiceId : null}
            />
            <DetailMeta
              label="Version"
              value={item.version ? "v" + item.version : null}
            />
          </div>

          <div className="rounded-lg border bg-muted/30 p-4">
            <p className="text-sm font-semibold text-foreground">Description</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {description || "No description provided."}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">
              Product files
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <DownloadButton
                href={instructionFile}
                icon={FileText}
                label="Instruction file"
                className="w-full"
              />
              <DownloadButton
                href={productFile}
                icon={FileArchive}
                label="Product file"
                className="w-full"
              />
              <DownloadButton
                href={videoDemo}
                icon={PlayCircle}
                label="Video demo"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

const EmptyState = ({
  description,
  icon: Icon,
  title,
}: {
  description: string;
  icon: LucideIcon;
  title: string;
}) => (
  <div className="rounded-lg border bg-background p-10 text-center">
    <Icon className="mx-auto size-10 text-muted-foreground" />
    <h2 className="mt-4 text-xl font-semibold">{title}</h2>
    <p className="mt-2 text-sm text-muted-foreground">{description}</p>
  </div>
);

const ProjectFiles = ({
  deliverables,
  isError,
  isLoading,
  onRetry,
}: {
  deliverables: ProjectDeliverable[];
  isError: boolean;
  isLoading: boolean;
  onRetry: () => void;
}) => {
  const files = deliverables.flatMap((deliverable) =>
    (deliverable.files ?? [])
      .filter((file) => Boolean(file.productFile))
      .map((file) => ({
        href: file.productFile,
        key: String(deliverable.deliverableId) + "-" + String(file.serviceFileId),
        label: stepLabels[deliverable.step] + " v" + deliverable.version,
      })),
  );

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner />
        Loading project files...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col gap-3 rounded-lg border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-red-700">Could not load project files.</p>
        <Button type="button" variant="outline" onClick={onRetry}>
          Try again
        </Button>
      </div>
    );
  }

  if (!files.length) {
    return (
      <p className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
        No product files are attached to this completed project yet.
      </p>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {files.map((file) => (
        <DownloadButton
          key={file.key}
          href={file.href}
          icon={Download}
          label={file.label}
          className="w-full"
        />
      ))}
    </div>
  );
};

const CompletedProjectCard = ({
  deliverables,
  isDeliverablesError,
  isDeliverablesLoading,
  onOpenWorkspace,
  onRetryDeliverables,
  project,
}: {
  deliverables: ProjectDeliverable[];
  isDeliverablesError: boolean;
  isDeliverablesLoading: boolean;
  onOpenWorkspace: () => void;
  onRetryDeliverables: () => void;
  project: ProjectCardType;
}) => (
  <article className="rounded-lg border bg-background p-5 shadow-sm">
    <div className="space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="truncate text-lg font-bold text-foreground">
              {project.title}
            </h2>
            <Badge className="border-emerald-200 bg-emerald-100 text-emerald-700">
              Completed
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Completed {formatDate(project.completedAt ?? project.updateAt)}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={onOpenWorkspace}
          disabled={!project.projectId}
        >
          <Eye className="size-4" />
          Open workspace
        </Button>
      </div>

      <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
        {project.description || project.expectedOutput || "No project description"}
      </p>

      <div className="grid gap-3 border-t pt-4 text-sm sm:grid-cols-3">
        <DetailMeta label="Expert" value={project.expertName} />
        <DetailMeta label="Budget" value={formatMoney(project.budget)} />
        <DetailMeta
          label="Status"
          value={formatStatus(project.workflowStatus ?? project.projectStatus)}
        />
      </div>

      <div className="space-y-3 border-t pt-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">
            Delivered files
          </p>
          <Badge variant="outline">
            {deliverables.length} deliverable{deliverables.length === 1 ? "" : "s"}
          </Badge>
        </div>
        <ProjectFiles
          deliverables={deliverables}
          isError={isDeliverablesError}
          isLoading={isDeliverablesLoading}
          onRetry={onRetryDeliverables}
        />
      </div>
    </div>
  </article>
);

const MyServicesTabs = ({
  activeTab,
  completedProjectCount,
  onTabChange,
  purchasedServiceCount,
}: {
  activeTab: MyServicesTab;
  completedProjectCount: number;
  onTabChange: (tab: MyServicesTab) => void;
  purchasedServiceCount: number;
}) => {
  const tabs: {
    count: number;
    icon: LucideIcon;
    label: string;
    value: MyServicesTab;
  }[] = [
    {
      count: purchasedServiceCount,
      icon: Sparkles,
      label: "AI services",
      value: "ai-services",
    },
    {
      count: completedProjectCount,
      icon: FolderCheck,
      label: "Completed projects",
      value: "completed-projects",
    },
  ];

  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;
        const Icon = tab.icon;

        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.value)}
            className={cn(
              "flex h-10 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition-colors",
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
            {tab.label}
            <Badge
              variant={isActive ? "secondary" : "outline"}
              className={cn(isActive && "border-transparent")}
            >
              {tab.count}
            </Badge>
          </button>
        );
      })}
    </div>
  );
};

function MyPurchasedServices() {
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

  const deliverableQueries = useQueries({
    queries: completedProjects.map((project) => ({
      queryKey: ["project-deliverables", project.projectId],
      queryFn: () => projectApi.getProjectDeliverables(project.projectId as number),
      enabled: Boolean(project.projectId),
    })),
  });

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
        purchasedServicesQuery.isLoading ? (
          <AIServiceLoading />
        ) : purchasedServicesQuery.isError ? (
          <AIServiceError onRetry={purchasedServicesQuery.refetch} />
        ) : purchasedServices.length === 0 ? (
          <EmptyState
            icon={Sparkles}
            title="No purchased AI services"
            description="AI services you buy from the marketplace will appear here."
          />
        ) : (
          <div className="space-y-5">
            {purchasedServices.map((item) => (
              <PurchasedServiceCard
                key={item.clientServiceId ?? item.serviceId}
                item={item}
                onViewDetail={() => setSelectedService(item)}
              />
            ))}
          </div>
        )
      ) : projectsQuery.isLoading ? (
        <AIServiceLoading />
      ) : projectsQuery.isError ? (
        <AIServiceError onRetry={projectsQuery.refetch} />
      ) : completedProjects.length === 0 ? (
        <EmptyState
          icon={FolderCheck}
          title="No completed projects"
          description="Completed projects will appear here so you can quickly download delivered data."
        />
      ) : (
        <div className="space-y-5">
          {completedProjects.map((project, index) => {
            const deliverableQuery = deliverableQueries[index];

            return (
              <CompletedProjectCard
                key={String(project.projectId ?? "pending") + "-" + String(project.invitationId)}
                deliverables={
                  (deliverableQuery?.data ?? []) as ProjectDeliverable[]
                }
                isDeliverablesError={Boolean(deliverableQuery?.isError)}
                isDeliverablesLoading={Boolean(deliverableQuery?.isLoading)}
                onOpenWorkspace={() => handleOpenWorkspace(project)}
                onRetryDeliverables={() => {
                  void deliverableQuery?.refetch();
                }}
                project={project}
              />
            );
          })}
        </div>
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
}

export default MyPurchasedServices;
