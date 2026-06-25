import { Bot, FilePenLine, MessageCircle, Pencil, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/models/routePath";
import { useDeleteAIService } from "@/hooks/useDeleteAIService";
import {
  formatAIServiceStatus,
  formatServiceFee,
  getAIServiceText,
} from "@/lib/aiServiceFormat";
import { toast } from "react-toastify";
import type { AIService } from "@/types/aiService.type";
import MyAIServiceOrderRequests from "./MyAIServiceOrderRequests";

function MyAIServiceCard({ service }: { service: AIService }) {
  const navigate = useNavigate();
  const deleteAIServiceMutation = useDeleteAIService();

  const handleEditService = () => {
    navigate(
      `${ROUTES.EXPERT_PAGE}/${ROUTES.MYAISERVICES}/${service.serviceId}/edit`,
    );
  };

  const handleDeleteService = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this AI service?",
    );

    if (!confirmed) return;

    deleteAIServiceMutation.mutate(service.serviceId, {
      onSuccess: () => {
        toast.success("AI service deleted successfully");
      },
      onError: () => {
        toast.error("Delete AI service failed");
      },
    });
  };

  return (
    <Card className="overflow-hidden shadow-none">
      <div className="grid min-h-56 md:grid-cols-[220px_minmax(0,1fr)]">
        <div className="flex min-h-48 items-center justify-center bg-muted">
          {service.serviceImage ? (
            <img
              src={service.serviceImage}
              alt=""
              className="size-full object-cover"
            />
          ) : (
            <Bot className="size-14 text-muted-foreground" />
          )}
        </div>

        <div className="flex min-w-0 flex-col p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <MyAIServiceOrderRequests />
              <h2 className="text-xl font-bold">{service.serviceName}</h2>
              {service.serviceStatus && (
                <Badge variant="outline">
                  {formatAIServiceStatus(service.serviceStatus)}
                </Badge>
              )}
            </div>
            <p className="text-xl font-bold">
              {formatServiceFee(service.serviceFee, service.currency)}
            </p>
          </div>

          <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">
            {getAIServiceText(service.serviceDescription)}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {service.category && (
              <Badge variant="outline">{service.category.categoryName}</Badge>
            )}
            {service.skills.map((skill) => (
              <Badge key={skill.skillId} variant="secondary">
                {skill.skillName}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-end gap-2 border-t p-5">
        <AIServiceVideoDemoButton videoDemo={service.videoDemo} />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="ghost">
              <Pencil className="size-4" /> Edit
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={() => toast.info("Edit status coming soon")}
            >
              <Pencil className="size-4" /> Edit status
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleEditService}>
              <FilePenLine className="size-4" /> Edit service
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          type="button"
          variant="ghost"
          className="text-red-600 hover:text-red-700"
          disabled={deleteAIServiceMutation.isPending}
          onClick={handleDeleteService}
        >
          <X className="size-4" />
          {deleteAIServiceMutation.isPending ? "Deleting..." : "Delete"}
        </Button>
      </div>
    </Card>
  );
}

export default MyAIServiceCard;
