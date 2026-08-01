import { useCallback, useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  Inbox,
  RefreshCcw,
} from "lucide-react";

import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PaymentMethodDialog from "@/components/payments/PaymentMethodDialog";
import SepayPaymentDialog from "@/components/payments/SepayPaymentDialog";
import ClientInvitationDetailDialog from "./client-invitations/ClientInvitationDetailDialog";
import ClientInvitationRowsSkeleton from "./client-invitations/ClientInvitationRowsSkeleton";
import ClientInvitationRow from "./client-invitations/ClientInvitationRow";
import { useCreateSepayInvitationPayment } from "@/hooks/useCreateSepayInvitationPayment";
import {
  useClientInvitations,
  useDeleteInvitation,
} from "@/hooks/useInvitations";
import { myProjectsQueryKey, useMyProjects } from "@/hooks/useMyProjects";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import { cn } from "@/lib/utils";
import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type { InvitationResponse } from "@/types/invitation.type";
import type { ReferenceType } from "@/types/notification.type";
import type { PaymentMethod, ProjectPaymentResponse } from "@/types/payment.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";
import { getPaymentErrorMessage } from "@/utils/paymentError";
import { toast } from "react-toastify";

import {
  canDeleteInvitation,
  getClientProjectPath,
  isFundedProject,
  isPaymentDeadlineExpired,
} from "./client-invitations/clientInvitationHelpers";

const INVITATION_REFERENCE_TYPES: ReferenceType[] = ["INVITATION"];

function ClientProjectInvitationsDashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  useMarkNotificationsReadByReference(INVITATION_REFERENCE_TYPES);
  const [selectedInvitation, setSelectedInvitation] =
    useState<InvitationResponse | null>(null);
  const [deleteInvitationTarget, setDeleteInvitationTarget] =
    useState<InvitationResponse | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentInvitation, setPaymentInvitation] =
    useState<InvitationResponse | null>(null);
  const [latestSepayPayment, setLatestSepayPayment] =
    useState<ProjectPaymentResponse | null>(null);

  const {
    data: invitations = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useClientInvitations();
  const {
    data: projects = [],
    isLoading: isProjectsLoading,
    isError: isProjectsError,
  } = useMyProjects("");
  const deleteInvitation = useDeleteInvitation();
  const isProjectLookupReady = !isProjectsLoading && !isProjectsError;

  const handlePaymentDeadlineExpired = useCallback(async () => {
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

    setPaymentInvitation((current) => {
      if (!current) return current;

      const latestInvitation =
        latestInvitations.find(
          (invitation) => invitation.invitationId === current.invitationId,
        ) ?? current;

      if (
        latestInvitation.invitationStatus !== "ACCEPTED" ||
        isPaymentDeadlineExpired(latestInvitation)
      ) {
        setPaymentOpen(false);
        return null;
      }

      return latestInvitation;
    });
  }, [refetch]);

  const fundedProjectByInvitationId = useMemo(() => {
    const projectMap = new Map<number, ProjectCardType>();

    projects.forEach((project) => {
      if (project.invitationId && isFundedProject(project)) {
        projectMap.set(project.invitationId, project);
      }
    });

    return projectMap;
  }, [projects]);

  const paymentMutation = useCreateSepayInvitationPayment((payment) => {
    setLatestSepayPayment(payment);
    setPaymentOpen(false);
    setPaymentInvitation(null);
  });

  const walletPaymentMutation = useMutation<
    ProjectPaymentResponse,
    ApiError,
    number
  >({
    mutationFn: paymentApi.createWalletInvitationPayment,
    onSuccess: async (payment) => {
      setPaymentOpen(false);
      setPaymentInvitation(null);
      toast.success("Đã thanh toán ký quỹ dự án bằng ví");
      await refetch();
      await queryClient.invalidateQueries({ queryKey: myProjectsQueryKey });
      navigate(getClientProjectPath(payment.referenceId));
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const invitationCountLabel = invitations.length
    ? `${invitations.length} lời mời`
    : "Không có lời mời";

  const openDetail = (invitation: InvitationResponse) => {
    setSelectedInvitation(invitation);
    setDetailOpen(true);
  };

  const handlePay = (invitation: InvitationResponse) => {
    const fundedProject = fundedProjectByInvitationId.get(
      invitation.invitationId,
    );

    if (fundedProject) {
      toast.info("Lời mời này đã được thanh toán");
      return;
    }

    if (isPaymentDeadlineExpired(invitation)) {
      toast.info("Đã hết hạn thanh toán");
      void handlePaymentDeadlineExpired();
      return;
    }

    setPaymentInvitation(invitation);
    setPaymentOpen(true);
  };

  const handleDeleteClick = (invitation: InvitationResponse) => {
    if (!canDeleteInvitation(invitation)) {
      toast.info("Không thể xóa lời mời đang chờ");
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

  const handlePaymentMethod = (method: PaymentMethod) => {
    if (!paymentInvitation) return;

    if (isPaymentDeadlineExpired(paymentInvitation)) {
      toast.info("Đã hết hạn thanh toán");
      setPaymentOpen(false);
      setPaymentInvitation(null);
      void handlePaymentDeadlineExpired();
      return;
    }

    if (method === "WALLET") {
      setLatestSepayPayment(null);
      walletPaymentMutation.mutate(paymentInvitation.invitationId);
      return;
    }

    paymentMutation.mutate(paymentInvitation.invitationId);
  };

  const handlePaymentOpenChange = (open: boolean) => {
    setPaymentOpen(open);

    if (!open) {
      setPaymentInvitation(null);
    }
  };

  const isPayingInvitation = (invitationId: number) => {
    return (
      (paymentMutation.isPending && paymentMutation.variables === invitationId) ||
      (walletPaymentMutation.isPending &&
        walletPaymentMutation.variables === invitationId)
    );
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Lời mời</h1>
          <p className="mt-1 text-muted-foreground">
            Xem lời mời dự án từ mới đến cũ và thanh toán ký quỹ sau khi chuyên gia chấp nhận.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <span className="text-sm font-medium text-muted-foreground">
            {invitationCountLabel}
          </span>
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
      </div>

      {isError && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 text-sm text-destructive">
            Tải lời mời thất bại. Vui lòng làm mới và thử lại.
          </CardContent>
        </Card>
      )}

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">Dự án & Chuyên gia</th>
                  <th className="px-4 py-4">Ngân sách & Thời gian</th>
                  <th className="px-4 py-4">Trạng thái</th>
                  <th className="px-4 py-4">Thời gian</th>
                  <th className="px-4 py-4 text-right">Thao tác</th>
                </tr>
              </thead>

              <tbody>
                {isLoading && <ClientInvitationRowsSkeleton />}

                {!isLoading &&
                  invitations.map((invitation) => {
                    const fundedProject = fundedProjectByInvitationId.get(
                      invitation.invitationId,
                    );
                    const isPaying = isPayingInvitation(invitation.invitationId);
                    const isDeleting =
                      deleteInvitation.isPending &&
                      deleteInvitation.variables === invitation.invitationId;

                    return (
                      <ClientInvitationRow
                        key={invitation.invitationId}
                        invitation={invitation}
                        fundedProject={fundedProject}
                        isProjectLookupReady={isProjectLookupReady}
                        isPaying={isPaying}
                        isDeleting={isDeleting}
                        isDeletePending={deleteInvitation.isPending}
                        onOpenDetail={openDetail}
                        onPay={handlePay}
                        onDelete={handleDeleteClick}
                        onPaymentDeadlineExpire={handlePaymentDeadlineExpired}
                      />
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
                          Không tìm thấy lời mời dự án
                        </h3>
                        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                          Lời mời đã gửi sẽ xuất hiện tại đây. Bạn có thể thanh toán ký quỹ sau khi chuyên gia chấp nhận.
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

      <ClientInvitationDetailDialog
        invitation={selectedInvitation}
        fundedProject={
          selectedInvitation
            ? fundedProjectByInvitationId.get(
                selectedInvitation.invitationId,
              ) ?? null
            : null
        }
        open={detailOpen}
        onOpenChange={setDetailOpen}
        onPay={handlePay}
        isProjectLookupReady={isProjectLookupReady}
        onPaymentDeadlineExpire={handlePaymentDeadlineExpired}
        isPaying={
          selectedInvitation
            ? isPayingInvitation(selectedInvitation.invitationId)
            : false
        }
      />

      <PaymentMethodDialog
        open={paymentOpen}
        onOpenChange={handlePaymentOpenChange}
        title="Thanh toán ký quỹ"
        description="Chọn phương thức nạp tiền cho lời mời đã được chấp nhận này."
        amount={paymentInvitation?.finalOfferedPrice}
        paymentSubject={paymentInvitation?.projectTitle}
        paymentDescription={paymentInvitation?.expertName ?? undefined}
        isSubmitting={paymentMutation.isPending || walletPaymentMutation.isPending}
        onConfirm={handlePaymentMethod}
      />

      <SepayPaymentDialog
        open={Boolean(latestSepayPayment)}
        onOpenChange={(open) => {
          if (!open) setLatestSepayPayment(null);
        }}
        payment={latestSepayPayment}
        title="Thanh toán ký quỹ dự án qua SePay"
        description="Xem thông tin chuyển khoản SePay được tạo cho lời mời này."
        itemTitle="Thanh toán ký quỹ dự án"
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

export default ClientProjectInvitationsDashboard;
