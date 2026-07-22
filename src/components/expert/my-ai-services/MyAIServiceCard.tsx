import {
  Bot,
  FileArchive,
  FilePenLine,
  MoreHorizontal,
  RefreshCcw,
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
import { useResubmitAIService } from "@/hooks/useAIServiceReview";
import {
  formatAIServiceStatus,
  formatServiceFee,
  getAIServiceStatusBadgeClassName,
  getAIServiceText,
} from "@/lib/aiServiceFormat";
import { ROUTES } from "@/models/routePath";
import type { AIService } from "@/types/aiService.type";

function MyAIServiceCard({ service }: { service: AIService }) {
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const navigate = useNavigate();
  const deleteAIServiceMutation = useDeleteAIService();
  const resubmitAIServiceMutation = useResubmitAIService();
  const visibleSkills = service.skills.slice(0, 2);
  const hiddenSkillCount = Math.max(service.skills.length - visibleSkills.length, 0);
  const productType = service.serviceFileResponse?.productType;
  const hasProductFile = Boolean(service.serviceFileResponse?.productFile);
  const canResubmit =
    service.serviceStatus === "REJECTED" || service.serviceStatus === "DRAFT";

  const handleEditService = () => {
    navigate(
      `${ROUTES.EXPERT_PAGE}/${ROUTES.MYAISERVICES}/${service.serviceId}/edit`,
    );
  };

  const handleConfirmDeleteService = () => {
    deleteAIServiceMutation.mutate(service.serviceId, {
      onSuccess: () => {
        setIsDeleteConfirmOpen(false);
        toast.success("Đã xóa dịch vụ AI thành công");
      },
      onError: () => {
        toast.error("Xóa dịch vụ AI thất bại");
      },
    });
  };

  const handleResubmitService = () => {
    resubmitAIServiceMutation.mutate(service.serviceId);
  };

  return (
    <>
      <Card className="group flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_18px_44px_rgb(7_26_61/0.12)]">
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border bg-muted/45">
          <div className="absolute right-2.5 top-2.5 z-10">
            {service.serviceStatus ? (
              <Badge
                variant="outline"
                className={getAIServiceStatusBadgeClassName(
                  service.serviceStatus,
                )}
              >
                {formatAIServiceStatus(service.serviceStatus)}
              </Badge>
            ) : null}
          </div>

          <div className="absolute left-2.5 top-2.5 z-10">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="size-9 border border-border bg-card/95 shadow-sm backdrop-blur"
                >
                  <MoreHorizontal className="size-4" />
                  <span className="sr-only">Thêm thao tác dịch vụ</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem
                  className="text-red-600 focus:text-red-700"
                  disabled={deleteAIServiceMutation.isPending}
                  onClick={() => setIsDeleteConfirmOpen(true)}
                >
                  <Trash2 className="size-4" />
                  Xóa
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="size-full p-2.5">
            {service.serviceImage ? (
              <img
                src={service.serviceImage}
                alt={service.serviceName}
                className="size-full rounded-md bg-background object-contain transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-background text-xs font-semibold text-muted-foreground">
                <Bot className="size-10 text-primary" />
                Không có ảnh
              </div>
            )}
          </div>

          {service.category ? (
            <Badge className="absolute bottom-2.5 left-2.5 z-10 max-w-[calc(100%-1.25rem)] truncate border border-white/20 bg-[#070A12]/90 text-white shadow-sm backdrop-blur">
              {service.category.categoryName}
            </Badge>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-1 flex-col p-3.5">
          <div className="min-w-0">
            <h2 className="line-clamp-2 min-h-12 break-words text-base font-extrabold leading-6 text-foreground">
              {service.serviceName}
            </h2>
            <p className="mt-1.5 text-xl font-black text-primary">
              {formatServiceFee(service.serviceFee, service.currency)}
            </p>
          </div>

          <p className="mt-2 break-words text-sm leading-5 text-muted-foreground">
            {getAIServiceText(service.serviceDescription)}
          </p>

          <div className="mt-2 flex min-h-7 flex-nowrap gap-1.5 overflow-hidden">
            {visibleSkills.map((skill) => (
              <Badge
                key={skill.skillId}
                variant="secondary"
                className="min-w-0 max-w-[45%] truncate font-semibold"
              >
                {skill.skillName}
              </Badge>
            ))}
            {hiddenSkillCount > 0 ? (
              <Badge variant="secondary" className="font-semibold">
                +{hiddenSkillCount}
              </Badge>
            ) : null}
          </div>

          <div className="mt-3 flex min-h-10 items-center justify-between gap-3 border-y border-border py-2 text-xs font-semibold text-muted-foreground">
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <FileArchive className="size-4 shrink-0 text-primary" />
              <span className="truncate">
                {productType
                  ? formatAIServiceStatus(productType)
                  : "Không có loại sản phẩm"}
              </span>
            </span>
            <span className={hasProductFile ? "text-emerald-700" : undefined}>
              {hasProductFile ? "Tệp đã sẵn sàng" : "Không có tệp"}
            </span>
          </div>

          {service.rejectionReason ? (
            <div className="mt-2 rounded-md border border-red-200 bg-red-50 p-2 text-xs text-red-700">
              <p className="font-bold">Lý do từ chối</p>
              <p className="mt-0.5 truncate leading-5">
                {service.rejectionReason}
              </p>
            </div>
          ) : null}

          <div className="mt-auto grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-2 pt-3">
            <AIServiceVideoDemoButton
              videoDemo={service.videoDemo}
              className="w-full justify-center"
            />
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={handleEditService}
            >
              <FilePenLine className="size-4" />
              Chỉnh sửa
            </Button>
            {canResubmit ? (
              <Button
                type="button"
                className="col-span-2 w-full"
                disabled={resubmitAIServiceMutation.isPending}
                onClick={handleResubmitService}
              >
                <RefreshCcw
                  className={
                    resubmitAIServiceMutation.isPending
                      ? "size-4 animate-spin"
                      : "size-4"
                  }
                />
                Gửi lại
              </Button>
            ) : null}
          </div>
        </div>
      </Card>

      <ConfirmActionDialog
        open={isDeleteConfirmOpen}
        onOpenChange={setIsDeleteConfirmOpen}
        title="Xóa dịch vụ AI?"
        description="Thao tác này sẽ xóa dịch vụ AI khỏi danh sách dịch vụ đang hoạt động. Vui lòng xác nhận trước khi tiếp tục."
        confirmLabel="Xóa"
        destructive
        isPending={deleteAIServiceMutation.isPending}
        onConfirm={handleConfirmDeleteService}
      />
    </>
  );
}

export default MyAIServiceCard;
