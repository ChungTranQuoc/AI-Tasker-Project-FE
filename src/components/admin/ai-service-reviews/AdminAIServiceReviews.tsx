import { useState } from "react";
import {
  BadgeCheck,
  Bot,
  FileArchive,
  FileText,
  RefreshCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";

import AIServiceVideoDemoButton from "@/components/ai-services/AIServiceVideoDemoButton";
import ServiceFileDownloadButton from "@/components/client/my-services/components/shared/ServiceFileDownloadButton";
import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import {
  useAdminAIServiceReviewQueue,
  useApproveAIService,
  useRejectAIService,
} from "@/hooks/useAIServiceReview";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import {
  formatAIServiceStatus,
  formatServiceFee,
  getAIServiceStatusBadgeClassName,
} from "@/lib/aiServiceFormat";
import { cn } from "@/lib/utils";
import type { AIService } from "@/types/aiService.type";
import type { ReferenceType } from "@/types/notification.type";

const EXPERT_SERVICE_REFERENCE_TYPES: ReferenceType[] = ["EXPERT_SERVICE"];

const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

function AdminAIServiceReviews() {
  useMarkNotificationsReadByReference(EXPERT_SERVICE_REFERENCE_TYPES);
  const [approvalTarget, setApprovalTarget] = useState<AIService | null>(null);
  const [rejectionTarget, setRejectionTarget] = useState<AIService | null>(
    null,
  );
  const [rejectReason, setRejectReason] = useState("");

  const reviewQueueQuery = useAdminAIServiceReviewQueue();
  const approveMutation = useApproveAIService();
  const rejectMutation = useRejectAIService();
  const services = reviewQueueQuery.data ?? [];

  const closeRejectDialog = () => {
    setRejectionTarget(null);
    setRejectReason("");
  };

  const handleReject = () => {
    if (!rejectionTarget) return;

    rejectMutation.mutate(
      {
        serviceId: rejectionTarget.serviceId,
        rejectionReason: rejectReason.trim(),
      },
      { onSuccess: closeRejectDialog },
    );
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold uppercase text-primary">
            <ShieldCheck className="size-4" />
            Quản trị viên xét duyệt
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Xét duyệt dịch vụ AI
          </h1>
          <p className="mt-1 text-muted-foreground">
            Xem xét các dịch vụ AI đã gửi trước khi chúng xuất hiện trên chợ dịch vụ.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={reviewQueueQuery.isFetching}
          onClick={() => void reviewQueueQuery.refetch()}
        >
          <RefreshCcw
            className={cn(
              "size-4",
              reviewQueueQuery.isFetching && "animate-spin",
            )}
          />
          Làm mới
        </Button>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">Dịch vụ</th>
                  <th className="px-4 py-4">Trạng thái xét duyệt</th>
                  <th className="px-4 py-4">Tệp</th>
                  <th className="px-4 py-4">Đã gửi</th>
                  <th className="px-4 py-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {reviewQueueQuery.isLoading ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Đang tải danh sách xét duyệt dịch vụ AI...
                      </div>
                    </td>
                  </tr>
                ) : null}

                {!reviewQueueQuery.isLoading && services.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-16">
                      <div className="flex flex-col items-center text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                          <Bot className="size-6 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-semibold">
                          Không có dịch vụ AI nào đang chờ xét duyệt
                        </h3>
                      </div>
                    </td>
                  </tr>
                ) : null}

                {services.map((service) => {
                  const serviceFile = service.serviceFileResponse;
                  const hasInstructionFile = Boolean(
                    serviceFile?.fileContent?.trim(),
                  );
                  const hasProductFile = Boolean(
                    serviceFile?.productFile?.trim(),
                  );

                  return (
                    <tr
                      key={service.serviceId}
                      className="border-t transition-colors hover:bg-muted/30"
                    >
                      <td className="px-4 py-5">
                        <div className="flex gap-3">
                          {service.serviceImage ? (
                            <img
                              src={service.serviceImage}
                              alt={service.serviceName}
                              className="size-16 rounded-md border object-cover"
                            />
                          ) : (
                            <div className="flex size-16 items-center justify-center rounded-md border bg-muted">
                              <Bot className="size-7 text-muted-foreground" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="font-semibold text-foreground">
                              {service.serviceName}
                            </div>
                            <div className="mt-1 text-xs text-primary">
                              {formatServiceFee(
                                service.serviceFee,
                                service.currency,
                              )}
                            </div>
                            <p className="mt-2 line-clamp-2 max-w-md text-xs leading-5 text-muted-foreground">
                              {service.serviceDescription}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <Badge
                          className={cn(
                            "border",
                            getAIServiceStatusBadgeClassName(
                              service.serviceStatus,
                            ),
                          )}
                        >
                          {formatAIServiceStatus(service.serviceStatus)}
                        </Badge>
                        <div className="mt-2 text-xs text-muted-foreground">
                          Lượt duyệt #{service.reviewCount ?? 1}
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <div className="grid gap-2">
                          {hasInstructionFile && serviceFile ? (
                            <ServiceFileDownloadButton
                              fallbackHref={serviceFile.fileContent}
                              icon={FileText}
                              kind="instruction"
                              label="Tệp hướng dẫn"
                              serviceFileId={serviceFile.serviceFileId}
                              serviceId={service.serviceId}
                              className="w-full bg-background"
                            />
                          ) : null}
                          {hasProductFile && serviceFile ? (
                            <ServiceFileDownloadButton
                              fallbackHref={serviceFile.productFile}
                              icon={FileArchive}
                              kind="product"
                              label="Tệp sản phẩm"
                              serviceFileId={serviceFile.serviceFileId}
                              serviceId={service.serviceId}
                              className="w-full bg-background"
                            />
                          ) : null}
                          <AIServiceVideoDemoButton
                            allowExternalOpen={false}
                            videoDemo={service.videoDemo}
                            className="w-full justify-center bg-background"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-5 text-muted-foreground">
                        {formatDate(service.submittedAt)}
                      </td>
                      <td className="px-4 py-5">
                        <div className="flex flex-wrap justify-end gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            disabled={
                              approveMutation.isPending ||
                              rejectMutation.isPending
                            }
                            onClick={() => setRejectionTarget(service)}
                          >
                            <XCircle className="size-4" />
                            Từ chối
                          </Button>
                          <Button
                            type="button"
                            disabled={
                              approveMutation.isPending ||
                              rejectMutation.isPending
                            }
                            onClick={() => setApprovalTarget(service)}
                          >
                            <BadgeCheck className="size-4" />
                            Phê duyệt
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <ConfirmActionDialog
        open={Boolean(approvalTarget)}
        onOpenChange={(open) => {
          if (!open) setApprovalTarget(null);
        }}
        title="Phê duyệt dịch vụ AI?"
        description="Dịch vụ sẽ được hiển thị trên chợ dịch vụ dành cho khách hàng."
        confirmLabel="Phê duyệt"
        isPending={approveMutation.isPending}
        onConfirm={() => {
          if (!approvalTarget) return;
          approveMutation.mutate(approvalTarget.serviceId, {
            onSuccess: () => setApprovalTarget(null),
          });
        }}
      />

      <Dialog
        open={Boolean(rejectionTarget)}
        onOpenChange={(open) => {
          if (!open) closeRejectDialog();
        }}
      >
        <DialogContent className="!w-[min(720px,calc(100vw-2rem))] !max-w-none">
          <DialogHeader>
            <DialogTitle>Từ chối dịch vụ AI</DialogTitle>
            <DialogDescription>
              Nêu rõ lý do để chuyên gia có thể chỉnh sửa và gửi lại.
            </DialogDescription>
          </DialogHeader>

          <Textarea
            value={rejectReason}
            onChange={(event) => setRejectReason(event.target.value)}
            placeholder="Thiếu tệp sản phẩm, hướng dẫn chưa rõ, bản demo không hợp lệ hoặc có vấn đề về giá..."
            className="min-h-32"
          />

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={rejectMutation.isPending}
              onClick={closeRejectDialog}
            >
              Hủy
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={rejectMutation.isPending || !rejectReason.trim()}
              onClick={handleReject}
            >
              {rejectMutation.isPending ? "Đang từ chối..." : "Từ chối"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default AdminAIServiceReviews;
