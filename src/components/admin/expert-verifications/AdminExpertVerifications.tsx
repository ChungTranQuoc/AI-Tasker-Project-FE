import { useState } from "react";
import {
  BadgeCheck,
  ExternalLink,
  FileCheck2,
  RefreshCcw,
  ShieldCheck,
  XCircle,
} from "lucide-react";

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
  useApproveExpertVerification,
  useRejectExpertVerification,
  useSubmittedExpertVerifications,
} from "@/hooks/useExpertVerification";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import { cn } from "@/lib/utils";
import type { ExpertVerificationResponse } from "@/types/expert-verification.type";
import type { ReferenceType } from "@/types/notification.type";

const SYSTEM_REFERENCE_TYPES: ReferenceType[] = ["NONE"];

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

const statusClasses: Record<string, string> = {
  SUBMITTED: "border-amber-200 bg-amber-50 text-amber-700",
  VERIFIED: "border-emerald-200 bg-emerald-50 text-emerald-700",
  REJECTED: "border-red-200 bg-red-50 text-red-700",
};

const statusLabels: Record<string, string> = {
  REJECTED: "Đã từ chối",
  SUBMITTED: "Đã gửi",
  VERIFIED: "Đã xác minh",
};

function AdminExpertVerifications() {
  useMarkNotificationsReadByReference(SYSTEM_REFERENCE_TYPES);
  const [approvalTarget, setApprovalTarget] =
    useState<ExpertVerificationResponse | null>(null);
  const [rejectionTarget, setRejectionTarget] =
    useState<ExpertVerificationResponse | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  const verificationsQuery = useSubmittedExpertVerifications();
  const approveMutation = useApproveExpertVerification();
  const rejectMutation = useRejectExpertVerification();

  const verifications = verificationsQuery.data ?? [];

  const closeRejectDialog = () => {
    setRejectionTarget(null);
    setRejectReason("");
  };

  const handleReject = () => {
    if (!rejectionTarget) return;

    rejectMutation.mutate(
      {
        verificationId: rejectionTarget.verificationId,
        reason: rejectReason.trim(),
      },
      {
        onSuccess: closeRejectDialog,
      },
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
            Xác minh chuyên gia
          </h1>
          <p className="mt-1 text-muted-foreground">
            Xem xét chứng chỉ đã gửi trước khi chuyên gia có thể nhận dự án hoặc đăng dịch vụ.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={verificationsQuery.isFetching}
          onClick={() => void verificationsQuery.refetch()}
        >
          <RefreshCcw
            className={cn(
              "size-4",
              verificationsQuery.isFetching && "animate-spin",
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
                  <th className="px-4 py-4">Chuyên gia</th>
                  <th className="px-4 py-4">Chứng chỉ</th>
                  <th className="px-4 py-4">Trạng thái</th>
                  <th className="px-4 py-4">Đã gửi</th>
                  <th className="px-4 py-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {verificationsQuery.isLoading ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Đang tải hồ sơ xác minh đã gửi...
                      </div>
                    </td>
                  </tr>
                ) : null}

                {!verificationsQuery.isLoading && verifications.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-16">
                      <div className="flex flex-col items-center text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                          <FileCheck2 className="size-6 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-semibold">
                          Không có chứng chỉ nào đã gửi
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          Chứng chỉ mới do chuyên gia gửi sẽ xuất hiện tại đây.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : null}

                {verifications.map((verification) => (
                  <tr
                    key={verification.verificationId}
                    className="border-t transition-colors hover:bg-muted/30"
                  >
                    <td className="px-4 py-5">
                      <div className="font-semibold text-foreground">
                        {verification.expertName || "Chuyên gia không xác định"}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {verification.expertEmail || "Không có email"}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Hồ sơ #{verification.expertProfileId ?? "Không có"}
                      </div>
                    </td>
                    <td className="px-4 py-5">
                      <Button
                        variant="outline"
                        className="w-full justify-center whitespace-normal"
                        asChild
                      >
                        <a
                          href={verification.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink className="size-4" />
                          Mở chứng chỉ
                        </a>
                      </Button>
                    </td>
                    <td className="px-4 py-5">
                      <Badge
                        className={cn(
                          "border",
                          statusClasses[verification.verificationStatus],
                        )}
                      >
                        {statusLabels[verification.verificationStatus]}
                      </Badge>
                    </td>
                    <td className="px-4 py-5 text-muted-foreground">
                      {formatDate(verification.createdAt)}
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
                          onClick={() => setRejectionTarget(verification)}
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
                          onClick={() => setApprovalTarget(verification)}
                        >
                          <BadgeCheck className="size-4" />
                          Phê duyệt
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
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
        title="Phê duyệt chứng chỉ chuyên gia?"
        description="Chuyên gia sẽ được phép gửi đề xuất, chấp nhận lời mời và đăng dịch vụ AI."
        confirmLabel="Phê duyệt"
        isPending={approveMutation.isPending}
        onConfirm={() => {
          if (!approvalTarget) return;
          approveMutation.mutate(approvalTarget.verificationId, {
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
            <DialogTitle>Từ chối chứng chỉ</DialogTitle>
            <DialogDescription>
              Nêu rõ lý do để chuyên gia biết cần gửi lại nội dung gì.
            </DialogDescription>
          </DialogHeader>

          <Textarea
            value={rejectReason}
            onChange={(event) => setRejectReason(event.target.value)}
            placeholder="Chứng chỉ đã hết hạn, bị mờ hoặc không khớp với hồ sơ chuyên gia..."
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

export default AdminExpertVerifications;
