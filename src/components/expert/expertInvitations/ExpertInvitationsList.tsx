import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import {
  Building2,
  CalendarDays,
  FileText,
  Inbox,
  RefreshCcw,
  Trash2,
} from "lucide-react";

import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  useAcceptInvitation,
  useDeleteInvitation,
  useExpertInvitations,
  useRejectInvitation,
} from "@/hooks/useInvitations";
import { useInvitationDeadlineCountdown } from "@/hooks/useInvitationDeadlineCountdown";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import { cn } from "@/lib/utils";
import type { InvitationResponse } from "@/types/invitation.type";
import type { ReferenceType } from "@/types/notification.type";
import type { RootState } from "@/redux/store";
import {
  getExpertVerificationMessage,
  isExpertVerified,
} from "@/utils/expertProfile";

import {
  formatDate,
  formatMoney,
  formatTimeLine,
  getClientLabel,
  statusStyles,
} from "./ExpertInvitationsHelperCode";
import InvitationDetailDialog from "./InvitationDetailDialog";
import InvitationRowsSkeleton from "./InvitationRowsSkeleton";

const INVITATION_REFERENCE_TYPES: ReferenceType[] = ["INVITATION"];

const invitationStatusLabels: Record<string, string> = {
  ACCEPTED: "Đã chấp nhận",
  EXPIRED: "Đã hết hạn",
  PAYMENT_EXPIRED: "Thanh toán đã hết hạn",
  PENDING: "Đang chờ",
  REJECTED: "Đã từ chối",
};

function canDeleteInvitation(invitation: InvitationResponse) {
  return invitation.invitationStatus !== "PENDING";
}

function InvitationExpiryCell({
  invitation,
  onExpired,
}: {
  invitation: InvitationResponse;
  onExpired: () => void;
}) {
  const shouldCountDown = invitation.invitationStatus === "PENDING";
  const countdown = useInvitationDeadlineCountdown({
    deadline: invitation.expiresAt,
    enabled: shouldCountDown,
    onExpire: onExpired,
  });

  return (
    <div className="mt-2">
      Hết hạn: {formatDate(invitation.expiresAt)}
      {shouldCountDown ? (
        <span className="ml-2 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 font-semibold text-amber-700">
          {countdown.isExpired ? "Đang kiểm tra..." : countdown.label}
        </span>
      ) : null}
    </div>
  );
}

function ExpertInvitationsList() {
  useMarkNotificationsReadByReference(INVITATION_REFERENCE_TYPES);
  const [selectedInvitation, setSelectedInvitation] =
    useState<InvitationResponse | null>(null);
  const [deleteInvitationTarget, setDeleteInvitationTarget] =
    useState<InvitationResponse | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const {
    data: invitations = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useExpertInvitations();
  const acceptInvitation = useAcceptInvitation();
  const rejectInvitation = useRejectInvitation();
  const deleteInvitation = useDeleteInvitation();
  const expertProfile = useSelector(
    (state: RootState) => state.currentUser?.expertProfile,
  );
  const verified = isExpertVerified(expertProfile);

  const isResponding =
    acceptInvitation.isPending || rejectInvitation.isPending;

  const handleInvitationExpired = useCallback(async () => {
    const result = await refetch();
    const latestInvitations = result.data ?? [];

    setSelectedInvitation((current) => {
      if (!current) return current;

      return (
        latestInvitations.find(
          (invitation) => invitation.invitationId === current.invitationId,
        ) ?? current
      );
    });
  }, [refetch]);

  const isRespondingInvitation = (invitationId: number) => {
    return (
      (acceptInvitation.isPending &&
        acceptInvitation.variables === invitationId) ||
      (rejectInvitation.isPending &&
        rejectInvitation.variables === invitationId)
    );
  };

  const openDetail = (invitation: InvitationResponse) => {
    setSelectedInvitation(invitation);
    setAcceptedTerms(false);
    setDetailOpen(true);
  };

  const openAcceptDetail = (invitation: InvitationResponse) => {
    if (!verified) {
      return;
    }

    setSelectedInvitation(invitation);
    setAcceptedTerms(false);
    setDetailOpen(true);
  };

  const handleConfirmAccept = (invitation: InvitationResponse) => {
    if (!acceptedTerms || !verified) return;

    acceptInvitation.mutate(invitation.invitationId, {
      onSuccess: (updatedInvitation) => {
        setSelectedInvitation((current) =>
          current?.invitationId === updatedInvitation.invitationId
            ? updatedInvitation
            : current,
        );
        setDetailOpen(false);
        setAcceptedTerms(false);
      },
    });
  };

  const handleReject = (invitation: InvitationResponse) => {
    rejectInvitation.mutate(invitation.invitationId, {
      onSuccess: (updatedInvitation) => {
        setSelectedInvitation((current) =>
          current?.invitationId === updatedInvitation.invitationId
            ? updatedInvitation
            : current,
        );
      },
    });
  };

  const handleDeleteClick = (invitation: InvitationResponse) => {
    if (!canDeleteInvitation(invitation)) {
      return;
    }

    setDeleteInvitationTarget(invitation);
  };

  const handleConfirmDelete = () => {
    if (!deleteInvitationTarget) return;

    deleteInvitation.mutate(deleteInvitationTarget.invitationId, {
      onSuccess: () => {
        if (
          selectedInvitation?.invitationId ===
          deleteInvitationTarget.invitationId
        ) {
          setSelectedInvitation(null);
          setDetailOpen(false);
        }

        setDeleteInvitationTarget(null);
      },
    });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Lời mời dành cho chuyên gia
          </h1>
          <p className="mt-1 text-muted-foreground">
            Xem xét và quản lý lời mời dự án riêng từ khách hàng.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => void refetch()}
          disabled={isFetching}
        >
          <RefreshCcw className={cn("size-4", isFetching && "animate-spin")} />
          Làm mới
        </Button>
      </div>

      {isError && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 text-sm text-destructive">
            Tải lời mời thất bại. Vui lòng làm mới và thử lại.
          </CardContent>
        </Card>
      )}

      {!verified ? (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4 text-sm font-medium text-amber-800">
            {getExpertVerificationMessage(expertProfile)}
          </CardContent>
        </Card>
      ) : null}

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">Dự án & Khách hàng</th>
                  <th className="px-4 py-4">Ngân sách & Thời gian</th>
                  <th className="px-4 py-4">Trạng thái</th>
                  <th className="px-4 py-4">Thời gian</th>
                  <th className="px-4 py-4 text-right">Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {isLoading && <InvitationRowsSkeleton />}

                {!isLoading &&
                  invitations.map((invitation) => {
                    const canRespond =
                      invitation.invitationStatus === "PENDING";
                    const canDelete = canDeleteInvitation(invitation);
                    const isDeleting =
                      deleteInvitation.isPending &&
                      deleteInvitation.variables === invitation.invitationId;
                    const currentResponding = isRespondingInvitation(
                      invitation.invitationId,
                    );

                    return (
                      <tr
                        key={invitation.invitationId}
                        className="border-t transition-colors hover:bg-muted/30"
                      >
                        <td className="px-4 py-5">
                          <div className="font-semibold text-foreground">
                            {invitation.projectTitle}
                          </div>
                          <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                            <Building2 className="size-4" />
                            <span>{getClientLabel(invitation)}</span>
                          </div>
                        </td>

                        <td className="px-4 py-5">
                          <div className="font-semibold text-primary">
                            {formatMoney(invitation.finalOfferedPrice)}
                          </div>
                          <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                            <FileText className="size-4" />
                            <span>{formatTimeLine(invitation)}</span>
                          </div>
                        </td>

                        <td className="px-4 py-5">
                          <Badge
                            variant="secondary"
                            className={cn(
                              "border uppercase",
                              statusStyles[invitation.invitationStatus],
                            )}
                          >
                            {invitationStatusLabels[invitation.invitationStatus]}
                          </Badge>
                        </td>

                        <td className="px-4 py-5 text-xs text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <CalendarDays className="size-4" />
                            <span>
                              Ngày tạo: {formatDate(invitation.createAt)}
                            </span>
                          </div>
                          <InvitationExpiryCell
                            invitation={invitation}
                            onExpired={handleInvitationExpired}
                          />
                        </td>

                        <td className="px-4 py-5">
                          <div className="flex flex-wrap justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => openDetail(invitation)}
                            >
                              Chi tiết
                            </Button>

                            {canRespond && (
                              <>
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  disabled={isResponding}
                                  onClick={() => handleReject(invitation)}
                                >
                                  {currentResponding &&
                                  rejectInvitation.isPending
                                    ? "Đang từ chối..."
                                    : "Từ chối"}
                                </Button>

                                <Button
                                  type="button"
                                  size="sm"
                                  disabled={isResponding || !verified}
                                  title={
                                    verified
                                      ? "Chấp nhận lời mời"
                                      : "Cần xác minh chuyên gia"
                                  }
                                  onClick={() => openAcceptDetail(invitation)}
                                >
                                  {currentResponding &&
                                  acceptInvitation.isPending
                                    ? "Đang chấp nhận..."
                                    : "Chấp nhận"}
                                </Button>
                              </>
                            )}

                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={!canDelete || deleteInvitation.isPending}
                              title={
                                canDelete
                                  ? "Xóa lời mời"
                                  : "Không thể xóa lời mời đang chờ"
                              }
                              onClick={() => handleDeleteClick(invitation)}
                            >
                              <Trash2 className="size-4" />
                              {isDeleting ? "Đang xóa..." : "Xóa"}
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                {!isLoading && invitations.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-16">
                      <div className="flex flex-col items-center justify-center text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                          <Inbox className="size-6 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-semibold">
                          Chưa có lời mời
                        </h3>
                        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                          Lời mời từ khách hàng sẽ xuất hiện tại đây khi họ mời bạn tham gia dự án riêng.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {!isLoading && invitations.length > 0 && (
            <div className="border-t px-4 py-4 text-xs text-muted-foreground">
              Đang hiển thị {invitations.length} lời mời
              {invitations.length === 1 ? "" : ""}
            </div>
          )}
        </CardContent>
      </Card>

      <InvitationDetailDialog
        invitation={selectedInvitation}
        open={detailOpen}
        onOpenChange={(open) => {
          setDetailOpen(open);
          if (!open && !isResponding) setAcceptedTerms(false);
        }}
        isResponding={isResponding}
        canAccept={verified}
        acceptedTerms={acceptedTerms}
        onAcceptedTermsChange={setAcceptedTerms}
        onAccept={handleConfirmAccept}
        onReject={handleReject}
        onDeadlineExpire={handleInvitationExpired}
      />

      <ConfirmActionDialog
        open={Boolean(deleteInvitationTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteInvitationTarget(null);
        }}
        title="Xóa lời mời?"
        description="Lời mời này sẽ bị ẩn khỏi danh sách. Không thể xóa lời mời đang chờ."
        confirmLabel="Xóa"
        cancelLabel="Hủy"
        destructive
        isPending={deleteInvitation.isPending}
        onConfirm={handleConfirmDelete}
      />

    </section>
  );
}

export default ExpertInvitationsList;
