import { useCallback, useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Circle,
  CreditCard,
  Eye,
  FileText,
  Inbox,
  ListChecks,
  RefreshCcw,
  Trash2,
  UserRound,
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
import PaymentMethodDialog from "@/components/payments/PaymentMethodDialog";
import SepayPaymentResponseCard from "@/components/payments/SepayPaymentResponseCard";
import {
  formatDate,
  formatMoney,
  formatTimeLine,
  splitInvitationDetailText,
  statusStyles,
} from "@/components/expert/expertInvitations/ExpertInvitationsHelperCode";
import { useCreateSepayInvitationPayment } from "@/hooks/useCreateSepayInvitationPayment";
import {
  useClientInvitations,
  useDeleteInvitation,
} from "@/hooks/useInvitations";
import { useInvitationDeadlineCountdown } from "@/hooks/useInvitationDeadlineCountdown";
import { myProjectsQueryKey, useMyProjects } from "@/hooks/useMyProjects";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/models/routePath";
import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type { InvitationResponse } from "@/types/invitation.type";
import type { ReferenceType } from "@/types/notification.type";
import type { PaymentMethod, ProjectPaymentResponse } from "@/types/payment.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";
import { getPaymentErrorMessage } from "@/utils/paymentError";
import { toast } from "react-toastify";

const INVITATION_REFERENCE_TYPES: ReferenceType[] = ["INVITATION"];

function formatStatus(status: string) {
  return status.replaceAll("_", " ");
}

function getClientProjectPath(projectId?: number | null) {
  const projectsPath = `${ROUTES.CLIENT_PAGE}/${ROUTES.PROJECTS_DASHBOARD}`;

  return projectId
    ? `${projectsPath}/${projectId}/workspace`
    : projectsPath;
}

function getExpertLabel(invitation: InvitationResponse) {
  return invitation.expertName?.trim() || "Unknown expert";
}

function canDeleteInvitation(invitation: InvitationResponse) {
  return invitation.invitationStatus !== "PENDING";
}

function canHavePaymentDeadline(invitation: InvitationResponse) {
  return ["ACCEPTED", "PAYMENT_EXPIRED"].includes(invitation.invitationStatus);
}

function getPaymentDeadline(invitation: InvitationResponse) {
  if (invitation.paymentDeadline) {
    return invitation.paymentDeadline;
  }

  if (!canHavePaymentDeadline(invitation) || !invitation.respondedAt) {
    return null;
  }

  const respondedAt = new Date(invitation.respondedAt);
  if (Number.isNaN(respondedAt.getTime())) {
    return null;
  }

  return new Date(respondedAt.getTime() + 24 * 60 * 60 * 1000).toISOString();
}

function isPaymentDeadlineExpired(invitation: InvitationResponse) {
  const paymentDeadline = getPaymentDeadline(invitation);
  if (!paymentDeadline) {
    return false;
  }

  const deadlineTime = new Date(paymentDeadline).getTime();
  return Number.isNaN(deadlineTime) ? false : deadlineTime <= Date.now();
}

function formatDateTime(value?: string | null) {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(date);
}

function isFundedProject(project: ProjectCardType) {
  const projectStatus = String(
    project.projectStatus ?? project.workflowStatus ?? "",
  ).toUpperCase();
  const escrowStatus = String(
    project.escrowStatus ?? project.paymentStatus ?? "",
  ).toUpperCase();

  return Boolean(project.projectId) && (
    project.canOpenWorkspace ||
    ["ACTIVE", "COMPLETED"].includes(projectStatus) ||
    ["HELD", "RELEASED"].includes(escrowStatus)
  );
}

function ClientInvitationDatesCell({
  invitation,
  fundedProject,
  onPaymentDeadlineExpire,
}: {
  invitation: InvitationResponse;
  fundedProject?: ProjectCardType | null;
  onPaymentDeadlineExpire: () => void;
}) {
  const paymentDeadline = getPaymentDeadline(invitation);
  const shouldCountDownPayment =
    invitation.invitationStatus === "ACCEPTED" &&
    Boolean(paymentDeadline) &&
    !fundedProject;
  const paymentCountdown = useInvitationDeadlineCountdown({
    deadline: paymentDeadline,
    enabled: shouldCountDownPayment,
    onExpire: onPaymentDeadlineExpire,
  });

  return (
    <td className="px-4 py-5 text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <CalendarDays className="size-4 shrink-0" />
        <span>Created: {formatDate(invitation.createAt)}</span>
      </div>
      {invitation.invitationStatus === "PENDING" ? (
        <div className="mt-2">
          Response deadline: {formatDateTime(invitation.expiresAt)}
        </div>
      ) : null}
      {fundedProject ? (
        <div className="mt-2 font-semibold text-emerald-700">
          Escrow paid. Workspace is ready.
        </div>
      ) : paymentDeadline && canHavePaymentDeadline(invitation) ? (
        <div className="mt-2">
          Payment deadline: {formatDateTime(paymentDeadline)}
          {shouldCountDownPayment ? (
            <span className="ml-2 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 font-semibold text-orange-700">
              {paymentCountdown.isExpired ? "Checking..." : paymentCountdown.label}
            </span>
          ) : null}
        </div>
      ) : null}
    </td>
  );
}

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
      toast.success("Project escrow paid by wallet");
      await refetch();
      await queryClient.invalidateQueries({ queryKey: myProjectsQueryKey });
      navigate(getClientProjectPath(payment.referenceId));
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const invitationCountLabel = invitations.length
    ? `${invitations.length} invitation${invitations.length > 1 ? "s" : ""}`
    : "No invitations";

  const openDetail = (invitation: InvitationResponse) => {
    setSelectedInvitation(invitation);
    setDetailOpen(true);
  };

  const handlePay = (invitation: InvitationResponse) => {
    const fundedProject = fundedProjectByInvitationId.get(
      invitation.invitationId,
    );

    if (fundedProject) {
      toast.info("This invitation has already been paid");
      return;
    }

    if (isPaymentDeadlineExpired(invitation)) {
      toast.info("Payment deadline is expired");
      void handlePaymentDeadlineExpired();
      return;
    }

    setPaymentInvitation(invitation);
    setPaymentOpen(true);
  };

  const handleDeleteClick = (invitation: InvitationResponse) => {
    if (!canDeleteInvitation(invitation)) {
      toast.info("Pending invitation cannot be deleted");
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
      toast.info("Payment deadline is expired");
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
          <h1 className="text-3xl font-bold tracking-tight">Invitations</h1>
          <p className="mt-1 text-muted-foreground">
            View project invitations from newest to oldest and pay escrow after the expert accepts.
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
            Refresh
          </Button>
        </div>
      </div>

      {isError && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 text-sm text-destructive">
            Failed to load invitations. Please refresh and try again.
          </CardContent>
        </Card>
      )}

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">Project & Expert</th>
                  <th className="px-4 py-4">Budget & Timeline</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Dates</th>
                  <th className="px-4 py-4 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {isLoading && <ClientInvitationRowsSkeleton />}

                {!isLoading &&
                  invitations.map((invitation) => {
                    const fundedProject = fundedProjectByInvitationId.get(
                      invitation.invitationId,
                    );
                    const canPay =
                      invitation.invitationStatus === "ACCEPTED" &&
                      !isPaymentDeadlineExpired(invitation) &&
                      !fundedProject &&
                      isProjectLookupReady;
                    const canDelete = canDeleteInvitation(invitation);
                    const isPaying = isPayingInvitation(invitation.invitationId);
                    const isDeleting =
                      deleteInvitation.isPending &&
                      deleteInvitation.variables === invitation.invitationId;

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
                            <UserRound className="size-4" />
                            <span>{getExpertLabel(invitation)}</span>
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
                            {formatStatus(invitation.invitationStatus)}
                          </Badge>
                        </td>

                        <ClientInvitationDatesCell
                          invitation={invitation}
                          fundedProject={fundedProject}
                          onPaymentDeadlineExpire={handlePaymentDeadlineExpired}
                        />

                        <td className="px-4 py-5">
                          <div className="flex flex-wrap justify-end gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => openDetail(invitation)}
                            >
                              <Eye className="size-4" />
                              Detail
                            </Button>

                            {canPay && (
                              <Button
                                type="button"
                                size="sm"
                                disabled={isPaying}
                                onClick={() => handlePay(invitation)}
                              >
                                {isPaying ? (
                                  <Spinner />
                                ) : (
                                  <CreditCard className="size-4" />
                                )}
                                Payment Escrow
                              </Button>
                            )}

                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={!canDelete || deleteInvitation.isPending}
                              title={
                                canDelete
                                  ? "Delete invitation"
                                  : "Pending invitation cannot be deleted"
                              }
                              onClick={() => handleDeleteClick(invitation)}
                            >
                              {isDeleting ? (
                                <Spinner />
                              ) : (
                                <Trash2 className="size-4" />
                              )}
                              Delete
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
                          No project invitations found
                        </h3>
                        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                          Sent invitations will appear here. Pay escrow becomes available after an expert accepts.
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
              Showing {invitations.length} invitation
              {invitations.length === 1 ? "" : "s"}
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
        title="Payment escrow"
        description="Choose how you want to fund this accepted invitation."
        amount={paymentInvitation?.finalOfferedPrice}
        paymentSubject={paymentInvitation?.projectTitle}
        paymentDescription={paymentInvitation?.expertName ?? undefined}
        referenceLabel="Invitation"
        referenceValue={paymentInvitation?.invitationId}
        isSubmitting={paymentMutation.isPending || walletPaymentMutation.isPending}
        onConfirm={handlePaymentMethod}
      />

      <Dialog
        open={Boolean(latestSepayPayment)}
        onOpenChange={(open) => {
          if (!open) setLatestSepayPayment(null);
        }}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Project escrow payment</DialogTitle>
            <DialogDescription>
              Review the generated SePay transfer information for this
              invitation.
            </DialogDescription>
          </DialogHeader>
          {latestSepayPayment ? (
            <SepayPaymentResponseCard
              payment={latestSepayPayment}
              title="Project escrow SePay payment"
              itemTitle="Project escrow payment"
            />
          ) : null}
        </DialogContent>
      </Dialog>

      <ConfirmActionDialog
        open={Boolean(deleteInvitationTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteInvitationTarget(null);
        }}
        title="Delete invitation?"
        description="This invitation will be hidden from your list. Pending invitations cannot be deleted."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        destructive
        isPending={deleteInvitation.isPending}
        onConfirm={handleConfirmDelete}
      />
    </section>
  );
}

function ClientInvitationRowsSkeleton() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, index) => (
        <tr key={index} className="border-t">
          {Array.from({ length: 5 }).map((__, cellIndex) => (
            <td key={cellIndex} className="px-4 py-5">
              <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
              <div className="mt-3 h-3 w-1/2 animate-pulse rounded bg-muted" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

type ClientInvitationDetailDialogProps = {
  invitation: InvitationResponse | null;
  fundedProject?: ProjectCardType | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPay: (invitation: InvitationResponse) => void;
  isProjectLookupReady: boolean;
  onPaymentDeadlineExpire: () => void;
  isPaying: boolean;
};

function ClientInvitationDetailDialog({
  invitation,
  fundedProject,
  open,
  onOpenChange,
  onPay,
  isProjectLookupReady,
  onPaymentDeadlineExpire,
  isPaying,
}: ClientInvitationDetailDialogProps) {
  const paymentDeadline = invitation ? getPaymentDeadline(invitation) : null;
  const shouldCountDownPayment =
    invitation?.invitationStatus === "ACCEPTED" &&
    Boolean(paymentDeadline) &&
    !fundedProject;
  const paymentCountdown = useInvitationDeadlineCountdown({
    deadline: paymentDeadline,
    enabled: shouldCountDownPayment,
    onExpire: onPaymentDeadlineExpire,
  });
  const canPay =
    invitation?.invitationStatus === "ACCEPTED" &&
    !isPaymentDeadlineExpired(invitation) &&
    !fundedProject &&
    isProjectLookupReady;

  if (!invitation) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-4xl lg:max-w-5xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {invitation.projectTitle}
          </DialogTitle>
          <DialogDescription>{getExpertLabel(invitation)}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid gap-4 rounded-xl border bg-muted/30 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-muted-foreground">Offered price</p>
              <p className="font-semibold">
                {formatMoney(invitation.finalOfferedPrice)}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">Timeline</p>
              <p className="font-semibold">{formatTimeLine(invitation)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Status</p>
              <Badge
                variant="secondary"
                className={cn(
                  "mt-1 border uppercase",
                  statusStyles[invitation.invitationStatus],
                )}
              >
                {formatStatus(invitation.invitationStatus)}
              </Badge>
            </div>

            <div>
              <p className="text-muted-foreground">Job post</p>
              <p className="font-semibold">{invitation.jobPostTitle}</p>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-4">
            <div className="mb-3 flex items-center gap-2 font-semibold">
              <FileText className="size-4 text-primary" />
              <h4>Final Requirement</h4>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
              {invitation.finalRequirement || "N/A"}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DetailList
              title="Expected output"
              value={invitation.expectedOutput}
            />
            <DetailList
              title="Acceptance criteria"
              value={invitation.acceptanceCriteria}
            />
          </div>

          <div className="grid gap-3 rounded-xl border p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-muted-foreground">Created</p>
              <p className="font-medium">{formatDate(invitation.createAt)}</p>
            </div>

            {invitation.invitationStatus === "PENDING" ? (
              <div>
                <p className="text-muted-foreground">Response deadline</p>
                <p className="font-medium">{formatDateTime(invitation.expiresAt)}</p>
              </div>
            ) : null}

            <div>
              <p className="text-muted-foreground">
                {fundedProject ? "Payment" : "Payment deadline"}
              </p>
              <p className="font-medium">
                {fundedProject ? "Escrow paid" : formatDateTime(paymentDeadline)}
              </p>
              {fundedProject ? (
                <p className="mt-1 text-xs font-semibold text-emerald-700">
                  Workspace is ready.
                </p>
              ) : shouldCountDownPayment ? (
                <p className="mt-1 text-xs font-semibold text-orange-700">
                  Time left: {paymentCountdown.isExpired ? "Checking..." : paymentCountdown.label}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-end">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          {canPay && (
            <Button type="button" disabled={isPaying} onClick={() => onPay(invitation)}>
              {isPaying ? <Spinner /> : <CreditCard className="size-4" />}
              Payment Escrow
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

type DetailListProps = {
  title: string;
  value: string | null | undefined;
};

function DetailList({ title, value }: DetailListProps) {
  const items = splitInvitationDetailText(value);

  return (
    <div className="rounded-xl border bg-background p-4">
      <div className="mb-3 flex items-center gap-2 font-semibold">
        <ListChecks className="size-4 text-primary" />
        <h4>{title}</h4>
      </div>

      {items.length > 0 ? (
        <ul className="space-y-2 text-sm text-muted-foreground">
          {items.map((item) => (
            <li key={item} className="flex gap-2 leading-6">
              <Circle className="mt-2 size-2 shrink-0 fill-primary text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">N/A</p>
      )}
    </div>
  );
}

export default ClientProjectInvitationsDashboard;
