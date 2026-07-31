import {
  CheckCircle2,
  FileArchive,
  FolderOpen,
  PauseCircle,
  RefreshCcw,
  ReceiptText,
  Scale,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import InvoiceDialog from "@/components/payments/InvoiceDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import { useMyDisputes } from "@/hooks/useDisputes";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import { formatStatusLabel } from "@/lib/statusLabel";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/models/routePath";
import type {
  DisputeProjectOutcome,
  DisputeResponse,
  DisputeStatus,
} from "@/types/dispute.type";
import type { ReferenceType } from "@/types/notification.type";
import type { InvoiceResponse } from "@/types/payment.type";

const DISPUTE_REFERENCE_TYPES: ReferenceType[] = ["DISPUTE"];

const statusLabels: Record<DisputeStatus, string> = {
  OPEN: "Đang mở",
  UNDER_REVIEW: "Đang xem xét",
  RESOLVED: "Đã giải quyết",
  REJECTED: "Đã từ chối",
};

const statusClassNames: Record<DisputeStatus, string> = {
  OPEN: "border-red-200 bg-red-50 text-red-700",
  UNDER_REVIEW: "border-amber-200 bg-amber-50 text-amber-700",
  RESOLVED: "border-emerald-200 bg-emerald-50 text-emerald-700",
  REJECTED: "border-border bg-muted text-muted-foreground",
};

const outcomeLabels: Record<DisputeProjectOutcome, string> = {
  PENDING_ADMIN_REVIEW: "Đang chờ quản trị viên",
  CONTINUE_PROJECT: "Dự án tiếp tục",
  CLOSE_PROJECT: "Dự án đã đóng",
};

const outcomeClassNames: Record<DisputeProjectOutcome, string> = {
  PENDING_ADMIN_REVIEW: "border-amber-200 bg-amber-50 text-amber-700",
  CONTINUE_PROJECT: "border-orange-200 bg-orange-50 text-orange-700",
  CLOSE_PROJECT: "border-border bg-muted text-muted-foreground",
};

const projectStatusLabels: Record<string, string> = {
  ACTIVE: "Đang hoạt động",
  CANCELED: "Đã hủy",
  COMPLETED: "Đã hoàn thành",
  DISPUTED: "Đang tranh chấp",
  HELD: "Đang được giữ",
  RELEASED: "Đã giải ngân",
  REVISION_REQUESTED: "Đã yêu cầu chỉnh sửa",
  WAITING_CLIENT_REVIEW: "Chờ khách hàng xem xét",
  DOCUMENT: "Tài liệu",
  FINAL_CONFIRMATION: "Xác nhận cuối",
  SOURCE_CODE: "Mã nguồn",
};

const formatProjectStatus = (status?: string | null) =>
  status
    ? projectStatusLabels[status] ?? formatStatusLabel(status)
    : "Không có";

const formatDateTime = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const getOutcome = (dispute: DisputeResponse): DisputeProjectOutcome =>
  dispute.projectOutcome ?? "PENDING_ADMIN_REVIEW";

const getDisplayEscrowAmount = (dispute: DisputeResponse) => {
  const heldAmount = dispute.escrowHeldAmount ?? 0;

  if (heldAmount > 0 || dispute.disputeStatus !== "RESOLVED") {
    return heldAmount;
  }

  return (
    (dispute.refundAmount ?? 0) +
    (dispute.releaseAmount ?? 0) +
    (dispute.escrowPlatformFee ?? 0)
  );
};

function DisputeReportCard({
  dispute,
  onOpenInvoice,
  onOpenWorkspace,
}: {
  dispute: DisputeResponse;
  onOpenInvoice: (invoice: InvoiceResponse) => void;
  onOpenWorkspace: (projectId: number) => void;
}) {
  const outcome = getOutcome(dispute);
  const project = dispute.project;
  const deliverables = dispute.deliverables ?? [];
  const latestDeliverable = deliverables[0];
  const displayEscrowAmount = getDisplayEscrowAmount(dispute);

  return (
    <Card className="overflow-hidden">
      <CardContent className="space-y-5 p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className={statusClassNames[dispute.disputeStatus]}>
                {statusLabels[dispute.disputeStatus]}
              </Badge>
              <Badge className={outcomeClassNames[outcome]}>
                {outcomeLabels[outcome]}
              </Badge>
              {dispute.escrowStatus ? (
                <Badge variant="outline">
                  {formatProjectStatus(dispute.escrowStatus)}
                </Badge>
              ) : null}
            </div>
            <h2 className="mt-3 break-words text-xl font-bold">
              {dispute.projectTitle}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Vụ việc #{dispute.disputeId} | Dự án #{dispute.projectId}
              {dispute.deliverableId
                ? ` | Bản bàn giao #${dispute.deliverableId}`
                : ""}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2 lg:justify-end">
            {dispute.invoice && dispute.disputeStatus === "RESOLVED" ? (
              <Button
                type="button"
                variant="outline"
                className="rounded-md"
                onClick={() => onOpenInvoice(dispute.invoice as InvoiceResponse)}
              >
                <ReceiptText className="size-4" />
                Xem hóa đơn
              </Button>
            ) : null}
            {dispute.projectId ? (
              <Button
                type="button"
                variant="outline"
                className="rounded-md"
                onClick={() => onOpenWorkspace(dispute.projectId)}
              >
                <FolderOpen className="size-4" />
                Không gian làm việc
              </Button>
            ) : null}
          </div>
        </div>

        <div
          className={cn(
            "rounded-md border p-4",
            outcome === "PENDING_ADMIN_REVIEW"
              ? "border-amber-200 bg-amber-50"
              : "bg-muted/35",
          )}
        >
          <div className="flex gap-3">
            {outcome === "PENDING_ADMIN_REVIEW" ? (
              <PauseCircle className="mt-0.5 size-5 shrink-0 text-amber-700" />
            ) : outcome === "CONTINUE_PROJECT" ? (
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-orange-700" />
            ) : (
              <XCircle className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
            )}
            <div className="min-w-0 text-sm">
              <p className="font-semibold">
                {outcome === "PENDING_ADMIN_REVIEW"
                  ? "Quản trị viên đang xem xét tranh chấp này"
                  : "Quyết định của quản trị viên"}
              </p>
              <p className="mt-1 break-words text-muted-foreground">
                {dispute.response?.trim() ||
                  "Quản trị viên chưa đăng phản hồi."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Tiền ký quỹ đang giữ
            </p>
            <p className="mt-1 font-bold text-primary">
              {formatWalletMoney(displayEscrowAmount)}
            </p>
          </div>
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Hoàn tiền cho khách hàng
            </p>
            <p className="mt-1 font-bold">
              {formatWalletMoney(dispute.refundAmount ?? 0)}
            </p>
          </div>
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Chuyên gia đã nhận
            </p>
            <p className="mt-1 font-bold">
              {formatWalletMoney(dispute.releaseAmount ?? 0)}
            </p>
          </div>
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Phí nền tảng
            </p>
            <p className="mt-1 font-bold">
              {formatWalletMoney(dispute.escrowPlatformFee ?? 0)}
            </p>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(240px,320px)]">
          <div className="rounded-md border bg-background p-4">
            <p className="text-sm font-semibold">Trạng thái dự án</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  Cột mốc bị tranh chấp
                </p>
                <p className="mt-1 break-words font-medium">
                  {dispute.disputedStepTitle ??
                    project?.currentStepTitle ??
                    "Không có"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  Trạng thái dự án hiện tại
                </p>
                <p className="mt-1 break-words font-medium">
                  {formatProjectStatus(
                    project?.milestoneStatus ?? project?.projectStatus,
                  )}
                </p>
              </div>
            </div>
            {dispute.disputedDeliverableVersion ? (
              <p className="mt-3 break-words text-sm font-medium text-orange-700">
                Bản bàn giao v{dispute.disputedDeliverableVersion}
                {dispute.disputedDeliverableSubmittedAt
                  ? ` gửi lúc ${formatDateTime(dispute.disputedDeliverableSubmittedAt)}`
                  : ""}
              </p>
            ) : null}
            {project?.currentStepDescription ? (
              <p className="mt-3 break-words text-sm text-muted-foreground">
                {project.currentStepDescription}
              </p>
            ) : null}
          </div>

          <div className="rounded-md border bg-background p-4">
            <div className="flex items-center gap-2">
              <FileArchive className="size-4 text-muted-foreground" />
              <p className="text-sm font-semibold">Sản phẩm bàn giao</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {deliverables.length} phiên bản đã gửi
              {deliverables.length === 1 ? "" : ""}
            </p>
            {latestDeliverable ? (
              <p className="mt-2 break-words text-xs text-muted-foreground">
                Mới nhất: {formatProjectStatus(latestDeliverable.step)} v
                {latestDeliverable.version} |{" "}
                {formatDateTime(latestDeliverable.submittedAt)}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <span>Ngày mở: {formatDateTime(dispute.createdAt)}</span>
          <span>Ngày giải quyết: {formatDateTime(dispute.resolvedAt)}</span>
          <span>Người báo cáo: {dispute.reporterName ?? "Không xác định"}</span>
          <span>Bên bị khiếu nại: {dispute.reportedAgainstName ?? "Không xác định"}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function DisputeReportsDashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const disputesQuery = useMyDisputes();
  const [selectedInvoice, setSelectedInvoice] =
    useState<InvoiceResponse | null>(null);
  useMarkNotificationsReadByReference(DISPUTE_REFERENCE_TYPES);
  const disputes = disputesQuery.data ?? [];
  const basePath = location.pathname.startsWith(ROUTES.EXPERT_PAGE)
    ? ROUTES.EXPERT_PAGE
    : ROUTES.CLIENT_PAGE;

  const openWorkspace = (projectId: number) => {
    navigate(`${basePath}/projects/${projectId}/workspace`);
  };

  return (
    <section className="app-page-shell space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Scale className="size-4" />
            Báo cáo trạng thái
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Báo cáo trạng thái tranh chấp
          </h1>
          <p className="mt-1 text-muted-foreground">
            Theo dõi quá trình quản trị viên xem xét, kết quả dự án và quyết định ký quỹ cho các dự án có tranh chấp.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={disputesQuery.isFetching}
          onClick={() => void disputesQuery.refetch()}
        >
          <RefreshCcw
            className={cn(
              "size-4",
              disputesQuery.isFetching && "animate-spin",
            )}
          />
          Làm mới
        </Button>
      </div>

      {disputesQuery.isLoading ? (
        <Card>
          <CardContent className="flex items-center gap-2 p-6 text-muted-foreground">
            <Spinner />
            Đang tải báo cáo trạng thái...
          </CardContent>
        </Card>
      ) : null}

      {!disputesQuery.isLoading && disputes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center p-12 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              <ShieldAlert className="size-6 text-muted-foreground" />
            </div>
            <h2 className="mt-4 font-semibold">Không có báo cáo tranh chấp</h2>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              Khi dự án có tranh chấp, quyết định của quản trị viên và kết quả ký quỹ sẽ xuất hiện tại đây.
            </p>
          </CardContent>
        </Card>
      ) : null}

      <div className="space-y-4">
        {disputes.map((dispute) => (
          <DisputeReportCard
            key={dispute.disputeId}
            dispute={dispute}
            onOpenInvoice={setSelectedInvoice}
            onOpenWorkspace={openWorkspace}
          />
        ))}
      </div>

      <InvoiceDialog
        invoice={selectedInvoice}
        open={Boolean(selectedInvoice)}
        onOpenChange={(open) => {
          if (!open) setSelectedInvoice(null);
        }}
        title="Hóa đơn giải quyết tranh chấp"
        panelTitle="Hóa đơn xử lý tranh chấp"
        description="Xem hóa đơn được tạo sau khi quản trị viên giải quyết tranh chấp này."
      />
    </section>
  );
}

export default DisputeReportsDashboard;
