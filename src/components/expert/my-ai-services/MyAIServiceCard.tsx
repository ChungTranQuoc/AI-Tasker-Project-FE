import {
  Bot,
  FileArchive,
  FilePenLine,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useDeleteAIService } from "@/hooks/useDeleteAIService";
import { useUpdateAIServiceStatus } from "@/hooks/useUpdateAIServiceStatus";
import {
  formatAIServiceStatus,
  formatServiceFee,
  getAIServiceStatusBadgeClassName,
  getAIServiceText,
} from "@/lib/aiServiceFormat";
import { ROUTES } from "@/models/routePath";
import type { EditableAIServiceStatus } from "@/services/updateAIServiceStatusApi";
import type { AIService } from "@/types/aiService.type";

import MyAIServiceStatusMenu from "./MyAIServiceStatusMenu";

function MyAIServiceCard({ service }: { service: AIService }) {
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const navigate = useNavigate();
  const deleteAIServiceMutation = useDeleteAIService();
  const updateStatusMutation = useUpdateAIServiceStatus();
  const visibleSkills = service.skills.slice(0, 4);
  const hiddenSkillCount = Math.max(service.skills.length - visibleSkills.length, 0);
  const productType = service.serviceFileResponse?.productType;
  const hasProductFile = Boolean(service.serviceFileResponse?.productFile);

  const handleEditService = () => {
    navigate(
      `${ROUTES.EXPERT_PAGE}/${ROUTES.MYAISERVICES}/${service.serviceId}/edit`,
    );
  };

  const submitStatusChange = (
    serviceStatus: EditableAIServiceStatus,
    onSuccess?: () => void,
  ) => {
    updateStatusMutation.mutate(
      { serviceId: service.serviceId, serviceStatus },
      {
        onSuccess: () => {
          onSuccess?.();
          toast.success("AI service status updated successfully");
        },
        onError: () => {
          toast.error("Update AI service status failed");
        },
      },
    );
  };

  const handleUpdateStatus = (serviceStatus: EditableAIServiceStatus) => {
    submitStatusChange(serviceStatus);
  };

  const handleConfirmDeleteService = () => {
    deleteAIServiceMutation.mutate(service.serviceId, {
      onSuccess: () => {
        setIsDeleteConfirmOpen(false);
        toast.success("AI service deleted successfully");
      },
      onError: () => {
        toast.error("Delete AI service failed");
      },
    });
  };

  return (
    <>
      <Card className="overflow-hidden rounded-md border border-border bg-card shadow-sm transition-all hover:border-primary/25 hover:shadow-[0_18px_44px_rgb(7_26_61/0.1)]">
        <div className="grid md:grid-cols-[176px_minmax(0,1fr)] xl:grid-cols-[176px_minmax(0,1fr)_232px]">
          <div className="border-b bg-muted p-3 md:border-b-0 md:border-r">
            {service.serviceImage ? (
              <img
                src={service.serviceImage}
                alt={service.serviceName}
                className="aspect-square w-full rounded-md border border-border bg-background object-contain p-1"
              />
            ) : (
              <div className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-background text-xs font-semibold text-muted-foreground">
                <Bot className="size-8 text-primary" />
                No image
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-4 p-5">
            <div className="min-w-0">
              <div className="flex min-w-0 flex-wrap items-start gap-2">
                <h2 className="min-w-0 text-xl font-extrabold tracking-tight text-foreground md:line-clamp-2">
                  {service.serviceName}
                </h2>
                {service.serviceStatus && (
                  <Badge
                    variant="outline"
                    className={getAIServiceStatusBadgeClassName(
                      service.serviceStatus,
                    )}
                  >
                    {formatAIServiceStatus(service.serviceStatus)}
                  </Badge>
                )}
              </div>
              <p className="mt-2 text-lg font-black text-primary">
                {formatServiceFee(service.serviceFee, service.currency)}
              </p>
            </div>

            <p className="line-clamp-3 break-words text-sm leading-6 text-muted-foreground">
              {getAIServiceText(service.serviceDescription)}
            </p>

            <div className="flex flex-wrap gap-2">
              {service.category && (
                <Badge variant="outline">{service.category.categoryName}</Badge>
              )}
              {visibleSkills.map((skill) => (
                <Badge key={skill.skillId} variant="secondary">
                  {skill.skillName}
                </Badge>
              ))}
              {hiddenSkillCount > 0 && (
                <Badge variant="secondary">+{hiddenSkillCount}</Badge>
              )}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-border pt-4 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <FileArchive className="size-4 text-primary" />
                {productType ? formatAIServiceStatus(productType) : "No product type"}
              </span>
              <span>{hasProductFile ? "Product file ready" : "No product file"}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t bg-muted/35 p-5 md:col-span-2 xl:col-span-1 xl:border-l xl:border-t-0">
            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
              <AIServiceVideoDemoButton
                videoDemo={service.videoDemo}
                className="w-full justify-center bg-background"
              />
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleEditService}
              >
                <FilePenLine className="size-4" />
                Edit Service
              </Button>
            </div>

            <div className="grid grid-cols-[1fr_auto] gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="outline" className="w-full">
                    <Pencil className="size-4" />
                    Status
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-44">
                  <MyAIServiceStatusMenu
                    currentStatus={service.serviceStatus}
                    isPending={updateStatusMutation.isPending}
                    onStatusChange={handleUpdateStatus}
                  />
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button type="button" variant="outline" size="icon">
                    <MoreHorizontal className="size-4" />
                    <span className="sr-only">More service actions</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    className="text-red-600 focus:text-red-700"
                    disabled={deleteAIServiceMutation.isPending}
                    onClick={() => setIsDeleteConfirmOpen(true)}
                  >
                    <Trash2 className="size-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </Card>

      <ConfirmActionDialog
        open={isDeleteConfirmOpen}
        onOpenChange={setIsDeleteConfirmOpen}
        title="Delete AI service?"
        description="This action will remove the AI service from your active service list. Please confirm before continuing."
        confirmLabel="Delete"
        destructive
        isPending={deleteAIServiceMutation.isPending}
        onConfirm={handleConfirmDeleteService}
      />
    </>
  );
}

export default MyAIServiceCard;
