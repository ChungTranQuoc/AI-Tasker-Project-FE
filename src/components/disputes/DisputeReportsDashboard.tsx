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
  OPEN: "Open",
  UNDER_REVIEW: "Under review",
  RESOLVED: "Resolved",
  REJECTED: "Rejected",
};

const statusClassNames: Record<DisputeStatus, string> = {
  OPEN: "border-red-200 bg-red-50 text-red-700",
  UNDER_REVIEW: "border-amber-200 bg-amber-50 text-amber-700",
  RESOLVED: "border-emerald-200 bg-emerald-50 text-emerald-700",
  REJECTED: "border-border bg-muted text-muted-foreground",
};

const outcomeLabels: Record<DisputeProjectOutcome, string> = {
  PENDING_ADMIN_REVIEW: "Waiting for admin",
  CONTINUE_PROJECT: "Project continues",
  CLOSE_PROJECT: "Project closed",
};

const outcomeClassNames: Record<DisputeProjectOutcome, string> = {
  PENDING_ADMIN_REVIEW: "border-amber-200 bg-amber-50 text-amber-700",
  CONTINUE_PROJECT: "border-orange-200 bg-orange-50 text-orange-700",
  CLOSE_PROJECT: "border-border bg-muted text-muted-foreground",
};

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
                <Badge variant="outline">{dispute.escrowStatus}</Badge>
              ) : null}
            </div>
            <h2 className="mt-3 break-words text-xl font-bold">
              {dispute.projectTitle}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Case #{dispute.disputeId} | Project #{dispute.projectId}
              {dispute.deliverableId
                ? ` | Deliverable #${dispute.deliverableId}`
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
                View invoice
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
                Workspace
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
                  ? "Admin is reviewing this dispute"
                  : "Admin decision"}
              </p>
              <p className="mt-1 break-words text-muted-foreground">
                {dispute.response?.trim() ||
                  "No admin response has been posted yet."}
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Held escrow
            </p>
            <p className="mt-1 font-bold text-primary">
              {formatWalletMoney(displayEscrowAmount)}
            </p>
          </div>
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Refund to client
            </p>
            <p className="mt-1 font-bold">
              {formatWalletMoney(dispute.refundAmount ?? 0)}
            </p>
          </div>
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Expert received
            </p>
            <p className="mt-1 font-bold">
              {formatWalletMoney(dispute.releaseAmount ?? 0)}
            </p>
          </div>
          <div className="rounded-md border bg-background p-3">
            <p className="text-xs font-semibold uppercase text-muted-foreground">
              Platform fee
            </p>
            <p className="mt-1 font-bold">
              {formatWalletMoney(dispute.escrowPlatformFee ?? 0)}
            </p>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(240px,320px)]">
          <div className="rounded-md border bg-background p-4">
            <p className="text-sm font-semibold">Project status</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  Disputed milestone
                </p>
                <p className="mt-1 break-words font-medium">
                  {dispute.disputedStepTitle ??
                    project?.currentStepTitle ??
                    "N/A"}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">
                  Current project status
                </p>
                <p className="mt-1 break-words font-medium">
                  {project?.milestoneStatus ?? project?.projectStatus ?? "N/A"}
                </p>
              </div>
            </div>
            {dispute.disputedDeliverableVersion ? (
              <p className="mt-3 break-words text-sm font-medium text-orange-700">
                Deliverable v{dispute.disputedDeliverableVersion}
                {dispute.disputedDeliverableSubmittedAt
                  ? ` submitted ${formatDateTime(dispute.disputedDeliverableSubmittedAt)}`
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
              <p className="text-sm font-semibold">Deliverables</p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {deliverables.length} submitted version
              {deliverables.length === 1 ? "" : "s"}
            </p>
            {latestDeliverable ? (
              <p className="mt-2 break-words text-xs text-muted-foreground">
                Latest: {latestDeliverable.step} v{latestDeliverable.version} |{" "}
                {formatDateTime(latestDeliverable.submittedAt)}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
          <span>Opened: {formatDateTime(dispute.createdAt)}</span>
          <span>Resolved: {formatDateTime(dispute.resolvedAt)}</span>
          <span>Reporter: {dispute.reporterName ?? "Unknown"}</span>
          <span>Against: {dispute.reportedAgainstName ?? "Unknown"}</span>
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
            Status reports
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Dispute Status Reports
          </h1>
          <p className="mt-1 text-muted-foreground">
            Track admin review, project outcome, and escrow decisions for your
            disputed projects.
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
          Refresh
        </Button>
      </div>

      {disputesQuery.isLoading ? (
        <Card>
          <CardContent className="flex items-center gap-2 p-6 text-muted-foreground">
            <Spinner />
            Loading status reports...
          </CardContent>
        </Card>
      ) : null}

      {!disputesQuery.isLoading && disputes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center p-12 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted">
              <ShieldAlert className="size-6 text-muted-foreground" />
            </div>
            <h2 className="mt-4 font-semibold">No dispute reports</h2>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              When a project is disputed, admin decisions and escrow results
              will appear here.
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
        title="Dispute resolution invoice"
        panelTitle="Dispute invoice"
        description="Review the invoice created after admin resolved this dispute."
      />
    </section>
  );
}

export default DisputeReportsDashboard;
