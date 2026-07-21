import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  CheckCircle2,
  FileArchive,
  RefreshCcw,
  Scale,
  Search,
  XCircle,
} from "lucide-react";
import { toast } from "react-toastify";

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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import { adminDisputesQueryKey, myDisputesQueryKey } from "@/hooks/useDisputes";
import { myProjectsQueryKey } from "@/hooks/useMyProjects";
import { useMarkNotificationsReadByReference } from "@/hooks/useNotificationReads";
import { walletQueryKeys } from "@/hooks/useWalletDashboard";
import { cn } from "@/lib/utils";
import { disputeApi } from "@/services/disputeApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  AdminDisputeFilterRequest,
  DisputeDecision,
  DisputeResponse,
  DisputeStatus,
  ResolveDisputeRequest,
} from "@/types/dispute.type";
import type { ReferenceType } from "@/types/notification.type";
import type { PaginationResult } from "@/types/pagination.type";
import { richTextToPlainText } from "@/utils/richText";

const PAGE_SIZE = 20;
const DISPUTE_REFERENCE_TYPES: ReferenceType[] = ["DISPUTE"];

type DisputeStatusFilter = DisputeStatus | "ALL";

const statusOptions: DisputeStatusFilter[] = [
  "ALL",
  "OPEN",
  "UNDER_REVIEW",
  "RESOLVED",
  "REJECTED",
];

const decisionOptions: DisputeDecision[] = [
  "RELEASE_EXPERT",
  "REFUND_CLIENT",
  "SPLIT",
  "REJECT",
];

const statusLabels: Record<DisputeStatusFilter, string> = {
  ALL: "All statuses",
  OPEN: "Open",
  UNDER_REVIEW: "Under review",
  RESOLVED: "Resolved",
  REJECTED: "Rejected",
};

const decisionLabels: Record<DisputeDecision, string> = {
  RELEASE_EXPERT: "Release all to expert",
  REFUND_CLIENT: "Refund all to client",
  SPLIT: "Split escrow",
  REJECT: "Reject and continue project",
};

const statusClassNames: Record<DisputeStatus, string> = {
  OPEN: "border-red-200 bg-red-50 text-red-700",
  UNDER_REVIEW: "border-amber-200 bg-amber-50 text-amber-700",
  RESOLVED: "border-emerald-200 bg-emerald-50 text-emerald-700",
  REJECTED: "border-border bg-muted text-muted-foreground",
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

const getDisputeErrorMessage = (error: ApiError) =>
  error.response?.data?.messages ??
  error.response?.data?.message ??
  "Dispute action failed";

const formatMoneyInput = (value: number) =>
  new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(
    Math.max(0, Math.round(value || 0)),
  );

const parseMoneyInput = (value: string) => {
  const digits = value.replace(/[^\d]/g, "");

  return digits ? Number(digits) : 0;
};

const getEscrowExpertAmount = (dispute: DisputeResponse | null) => {
  const heldAmount = dispute?.escrowHeldAmount ?? 0;

  if (dispute?.escrowExpertAmount != null) {
    return Math.max(0, dispute.escrowExpertAmount);
  }

  if (dispute?.escrowPlatformFee != null) {
    return Math.max(0, heldAmount - dispute.escrowPlatformFee);
  }

  return Math.max(0, Math.round(heldAmount * 0.9));
};

const getNetReleaseAmount = (
  grossReleaseAmount: number,
  heldAmount: number,
  fullExpertAmount: number,
) => {
  const gross = Math.max(0, Math.round(grossReleaseAmount || 0));

  if (gross === 0) return 0;
  if (heldAmount <= 0) return gross;

  return Math.max(0, Math.round(gross * (fullExpertAmount / heldAmount)));
};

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

type ResolveDisputeDialogProps = {
  dispute: DisputeResponse | null;
  open: boolean;
  isPending: boolean;
  onOpenChange: (open: boolean) => void;
  onResolve: (payload: ResolveDisputeRequest) => void;
};

const ResolveDisputeDialog = ({
  dispute,
  open,
  isPending,
  onOpenChange,
  onResolve,
}: ResolveDisputeDialogProps) => {
  const heldAmount = dispute?.escrowHeldAmount ?? 0;
  const fullExpertAmount = getEscrowExpertAmount(dispute);
  const fullPlatformFee = Math.max(0, heldAmount - fullExpertAmount);
  const formatNetReleaseInput = (grossReleaseAmount: number) =>
    formatMoneyInput(
      getNetReleaseAmount(grossReleaseAmount, heldAmount, fullExpertAmount),
    );
  const [decision, setDecision] =
    useState<DisputeDecision>("RELEASE_EXPERT");
  const [refundAmount, setRefundAmount] = useState(formatMoneyInput(0));
  const [releaseAmount, setReleaseAmount] = useState(
    formatNetReleaseInput(heldAmount),
  );
  const [response, setResponse] = useState("");
  const recentMessages = (dispute?.messages ?? []).slice(-5);

  const applyDecision = (nextDecision: DisputeDecision) => {
    setDecision(nextDecision);

    if (nextDecision === "RELEASE_EXPERT") {
      setRefundAmount(formatMoneyInput(0));
      setReleaseAmount(formatNetReleaseInput(heldAmount));
    }

    if (nextDecision === "REFUND_CLIENT") {
      setRefundAmount(formatMoneyInput(heldAmount));
      setReleaseAmount(formatMoneyInput(0));
    }

    if (nextDecision === "SPLIT") {
      const refund = Math.floor(heldAmount / 2);
      const releaseGross = heldAmount - refund;

      setRefundAmount(formatMoneyInput(refund));
      setReleaseAmount(formatNetReleaseInput(releaseGross));
    }

    if (nextDecision === "REJECT") {
      setRefundAmount(formatMoneyInput(0));
      setReleaseAmount(formatMoneyInput(0));
    }
  };

  const handleRefundAmountChange = (value: string) => {
    const refund = parseMoneyInput(value);
    setRefundAmount(formatMoneyInput(refund));

    if (decision === "SPLIT") {
      setReleaseAmount(formatNetReleaseInput(heldAmount - refund));
    }
  };

  const handleSubmit = () => {
    if (!dispute) return;

    const responseText = response.trim() || undefined;

    if (decision === "RELEASE_EXPERT") {
      onResolve({
        decision,
        refundAmount: 0,
        releaseAmount: heldAmount,
        response: responseText,
      });
      return;
    }

    if (decision === "REFUND_CLIENT") {
      onResolve({
        decision,
        refundAmount: heldAmount,
        releaseAmount: 0,
        response: responseText,
      });
      return;
    }

    if (decision === "REJECT") {
      onResolve({ decision, response: responseText });
      return;
    }

    const refund = parseMoneyInput(refundAmount);

    if (!Number.isFinite(refund) || refund < 0 || refund > heldAmount) {
      toast.error("Refund amount must be between 0 and held escrow amount");
      return;
    }

    const releaseGross = Math.max(0, heldAmount - refund);

    onResolve({
      decision,
      refundAmount: refund,
      releaseAmount: releaseGross,
      response: responseText,
    });
  };

  const refundEditable = decision === "SPLIT";
  const activeRefundAmount = parseMoneyInput(refundAmount);
  const activeReleaseGrossAmount =
    decision === "RELEASE_EXPERT"
      ? heldAmount
      : decision === "SPLIT"
        ? Math.max(0, heldAmount - activeRefundAmount)
        : 0;
  const activeExpertAmount = getNetReleaseAmount(
    activeReleaseGrossAmount,
    heldAmount,
    fullExpertAmount,
  );
  const activePlatformFee = Math.max(
    0,
    activeReleaseGrossAmount - activeExpertAmount,
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid max-h-[min(94vh,900px)] w-[calc(100vw-2rem)] max-w-none grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-0 sm:max-w-[calc(100vw-2rem)] lg:max-w-[1160px]">
        <DialogHeader>
          <div className="border-b px-6 py-5">
            <DialogTitle>Resolve dispute</DialogTitle>
            <DialogDescription>
            Release, refund, or split closes the project. Reject keeps escrow
            held and allows the project to continue.
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="min-h-0 space-y-4 overflow-y-auto px-6 py-5">
          <div className="rounded-md border bg-muted/40 p-3 text-sm">
            <div className="font-semibold">
              {dispute?.projectTitle ?? "Project"}
            </div>
            <div className="mt-1 text-muted-foreground">
              Held escrow: {formatWalletMoney(heldAmount)}
            </div>
            <div className="mt-1 text-muted-foreground">
              Platform fee retained: {formatWalletMoney(fullPlatformFee)}
            </div>
            <div className="mt-1 text-muted-foreground">
              Expert receives if fully released:{" "}
              {formatWalletMoney(fullExpertAmount)}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              Project #{dispute?.projectId ?? "N/A"}
              {dispute?.project?.jobPostId
                ? ` | Job post #${dispute.project.jobPostId}`
                : ""}
              {dispute?.conversationId
                ? ` | Conversation #${dispute.conversationId}`
                : ""}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="rounded-md border bg-background p-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  Disputed milestone
                </p>
                <p className="mt-1 break-words">
                  {dispute?.disputedStepTitle ??
                    dispute?.project?.currentStepTitle ??
                    "N/A"}
                </p>
              </div>
              <div className="rounded-md border bg-background p-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  Current project status
                </p>
                <p className="mt-1 break-words">
                  {dispute?.project?.milestoneStatus ??
                    dispute?.project?.projectStatus ??
                    "N/A"}
                </p>
              </div>
            </div>
            {dispute?.deliverables?.length ? (
              <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <FileArchive className="size-4" />
                {dispute.deliverables.length} deliverable version
                {dispute.deliverables.length === 1 ? "" : "s"} submitted
              </div>
            ) : null}
            {dispute?.project?.description || dispute?.project?.expectedOutput ? (
              <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
                {dispute.project.description ? (
                  <div className="rounded-md border bg-background p-2">
                    <p className="font-semibold text-foreground">Requirement</p>
                    <p className="mt-1 line-clamp-3 break-words">
                      {dispute.project.description}
                    </p>
                  </div>
                ) : null}
                {dispute.project.expectedOutput ? (
                  <div className="rounded-md border bg-background p-2">
                    <p className="font-semibold text-foreground">Expected output</p>
                    <p className="mt-1 line-clamp-3 break-words">
                      {dispute.project.expectedOutput}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : null}
            <div className="mt-3 rounded-md border bg-background p-2 text-xs">
              <p className="font-semibold text-foreground">Dispute details</p>
              <p className="mt-1 break-words text-muted-foreground">
                {richTextToPlainText(dispute?.reason)}
              </p>
              {dispute?.evidence ? (
                <p className="mt-2 break-words text-muted-foreground">
                  Evidence: {richTextToPlainText(dispute.evidence)}
                </p>
              ) : null}
            </div>
            {recentMessages.length ? (
              <div className="mt-3 rounded-md border bg-background p-2 text-xs">
                <p className="font-semibold text-foreground">
                  Recent project messages
                </p>
                <div className="mt-2 space-y-2">
                  {recentMessages.map((message) => (
                    <div
                      key={message.messageId}
                      className="rounded-md bg-muted/40 p-2"
                    >
                      <p className="font-medium text-foreground">
                        {message.senderName ?? `User #${message.senderId}`}
                        <span className="ml-2 font-normal text-muted-foreground">
                          {formatDateTime(message.sendAt)}
                        </span>
                      </p>
                      <p className="mt-1 whitespace-pre-wrap break-words text-muted-foreground">
                        {message.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <label className="space-y-2">
            <span className="text-sm font-semibold">Decision</span>
            <Select
              value={decision}
              disabled={isPending}
              onValueChange={(value) =>
                applyDecision(value as DisputeDecision)
              }
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {decisionOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {decisionLabels[option]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold">Refund to client</span>
              <Input
                inputMode="numeric"
                value={refundAmount}
                disabled={isPending || !refundEditable}
                onChange={(event) => handleRefundAmountChange(event.target.value)}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold">Expert receives</span>
              <Input
                inputMode="numeric"
                value={releaseAmount}
                disabled
              />
            </label>
          </div>

          {activeReleaseGrossAmount > 0 ? (
            <p className="text-xs text-muted-foreground">
              Gross release {formatWalletMoney(activeReleaseGrossAmount)} minus
              platform fee {formatWalletMoney(activePlatformFee)} leaves expert
              with {formatWalletMoney(activeExpertAmount)}.
            </p>
          ) : null}

          {decision === "SPLIT" ? (
            <p className="text-xs text-muted-foreground">
              Split mode calculates the expert amount from the escrow remaining
              after the client refund, then deducts the platform fee from that
              expert side.
            </p>
          ) : null}

          <label className="space-y-2">
            <span className="text-sm font-semibold">Admin response</span>
            <Textarea
              rows={4}
              value={response}
              disabled={isPending}
              placeholder="Explain the decision for client and expert."
              onChange={(event) => setResponse(event.target.value)}
            />
          </label>
        </div>

        <DialogFooter className="border-t bg-muted/25 px-6 py-4">
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            className="h-11 min-w-28 rounded-md border-border bg-background px-5 text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-orange-50"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isPending}
            className="h-11 min-w-32 rounded-md px-5 text-sm font-bold shadow-md shadow-primary/25"
            onClick={handleSubmit}
          >
            {isPending ? <Spinner /> : <CheckCircle2 className="size-4" />}
            Resolve
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

function AdminDisputesDashboard() {
  const queryClient = useQueryClient();
  useMarkNotificationsReadByReference(DISPUTE_REFERENCE_TYPES);
  const [status, setStatus] = useState<DisputeStatusFilter>("ALL");
  const [searchDraft, setSearchDraft] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [resolveTarget, setResolveTarget] =
    useState<DisputeResponse | null>(null);

  const filterPayload = useMemo<AdminDisputeFilterRequest>(
    () => ({
      page,
      size: PAGE_SIZE,
      sortBy: "createAt",
      sortDirection: "DESCENDING",
      search: search || undefined,
      disputeStatus: status === "ALL" ? undefined : status,
    }),
    [page, search, status],
  );

  const disputesQuery = useQuery<PaginationResult<DisputeResponse>, ApiError>({
    queryKey: [...adminDisputesQueryKey, filterPayload],
    queryFn: () => disputeApi.filterAdminDisputes(filterPayload),
  });

  const resolveMutation = useMutation<
    DisputeResponse,
    ApiError,
    { disputeId: number; payload: ResolveDisputeRequest }
  >({
    mutationFn: disputeApi.resolveDispute,
    onSuccess: async () => {
      toast.success("Dispute resolved");
      setResolveTarget(null);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminDisputesQueryKey }),
        queryClient.invalidateQueries({ queryKey: myDisputesQueryKey }),
        queryClient.invalidateQueries({ queryKey: myProjectsQueryKey }),
        queryClient.invalidateQueries({ queryKey: walletQueryKeys.myWallet }),
        queryClient.invalidateQueries({ queryKey: walletQueryKeys.transactions }),
      ]);
    },
    onError: (error) => {
      toast.error(getDisputeErrorMessage(error));
    },
  });

  const disputes = disputesQuery.data?.content ?? [];
  const meta = disputesQuery.data?.metaData;

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearch(searchDraft.trim());
    setPage(0);
  };

  const handleResolve = (payload: ResolveDisputeRequest) => {
    if (!resolveTarget) return;

    resolveMutation.mutate({
      disputeId: resolveTarget.disputeId,
      payload,
    });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Dispute Center
          </h1>
          <p className="mt-1 text-muted-foreground">
            Review paused projects, decide escrow ownership, and close disputes.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={disputesQuery.isFetching}
          onClick={() => void disputesQuery.refetch()}
        >
          <RefreshCcw
            className={
              disputesQuery.isFetching ? "size-4 animate-spin" : "size-4"
            }
          />
          Refresh
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <form
            className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px_auto]"
            onSubmit={handleSearchSubmit}
          >
            <Input
              value={searchDraft}
              placeholder="Search project, reason, reporter..."
              onChange={(event) => setSearchDraft(event.target.value)}
            />
            <Select
              value={status}
              onValueChange={(value) => {
                setStatus(value as DisputeStatusFilter);
                setPage(0);
              }}
            >
              <SelectTrigger className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {statusLabels[option]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="submit">
              <Search className="size-4" />
              Search
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">Case</th>
                  <th className="px-4 py-4">Parties</th>
                  <th className="px-4 py-4">Reason</th>
                  <th className="px-4 py-4">Escrow</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Created</th>
                  <th className="px-4 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {disputesQuery.isLoading ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Loading disputes...
                      </div>
                    </td>
                  </tr>
                ) : null}

                {!disputesQuery.isLoading && disputes.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-16">
                      <div className="flex flex-col items-center text-center">
                        <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                          <Scale className="size-6 text-muted-foreground" />
                        </div>
                        <h3 className="mt-4 font-semibold">No disputes</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          New project disputes will appear here for admin review.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : null}

                {disputes.map((dispute) => {
                  const isClosed = ["RESOLVED", "REJECTED"].includes(
                    dispute.disputeStatus,
                  );
                  const displayEscrowAmount = getDisplayEscrowAmount(dispute);

                  return (
                    <tr
                      key={dispute.disputeId}
                      className="border-t transition-colors hover:bg-muted/30"
                    >
                      <td className="px-4 py-5">
                        <div className="break-words font-semibold">
                          #{dispute.disputeId} - {dispute.projectTitle}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Project #{dispute.projectId}
                          {dispute.deliverableId
                            ? ` | Deliverable #${dispute.deliverableId}`
                            : ""}
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                          {dispute.disputedStepTitle ||
                          dispute.project?.currentStepTitle ? (
                            <Badge
                              variant="outline"
                              className="max-w-full border-orange-200 bg-orange-50 text-orange-700 whitespace-normal"
                            >
                              <span className="break-words">
                                Disputed:{" "}
                                {dispute.disputedStepTitle ??
                                  dispute.project?.currentStepTitle}
                              </span>
                            </Badge>
                          ) : null}
                          {dispute.project?.milestoneStatus ? (
                            <Badge variant="secondary">
                              {dispute.project.milestoneStatus}
                            </Badge>
                          ) : null}
                        </div>
                        {dispute.deliverables?.length ? (
                          <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                            <FileArchive className="size-3.5" />
                            {dispute.deliverables.length} deliverable versions
                          </div>
                        ) : null}
                      </td>
                      <td className="px-4 py-5">
                        <div className="font-medium">
                          Reporter: {dispute.reporterName ?? "Unknown"}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Against: {dispute.reportedAgainstName ?? "Unknown"}
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <p className="line-clamp-3 break-words leading-5">
                          {richTextToPlainText(dispute.reason)}
                        </p>
                        {dispute.evidence ? (
                          <p className="mt-2 line-clamp-2 break-words text-xs text-muted-foreground">
                            Evidence: {richTextToPlainText(dispute.evidence)}
                          </p>
                        ) : null}
                        {dispute.projectOutcome === "PENDING_ADMIN_REVIEW" ? (
                          <p className="mt-2 flex items-start gap-1 text-xs font-medium text-amber-700">
                            <AlertTriangle className="size-3.5" />
                            Project paused for admin review
                          </p>
                        ) : null}
                      </td>
                      <td className="px-4 py-5">
                        <div className="font-semibold text-primary">
                          Held: {formatWalletMoney(displayEscrowAmount)}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Refund {formatWalletMoney(dispute.refundAmount ?? 0)}
                          {" | "}
                          Expert {formatWalletMoney(dispute.releaseAmount ?? 0)}
                          {dispute.escrowPlatformFee ? (
                            <>
                              {" | "}
                              Fee{" "}
                              {formatWalletMoney(dispute.escrowPlatformFee)}
                            </>
                          ) : null}
                        </div>
                      </td>
                      <td className="px-4 py-5">
                        <Badge
                          className={cn(
                            "whitespace-normal",
                            statusClassNames[dispute.disputeStatus],
                          )}
                        >
                          {statusLabels[dispute.disputeStatus]}
                        </Badge>
                        {dispute.disputeDecision ? (
                          <div className="mt-2 text-xs text-muted-foreground">
                            {decisionLabels[dispute.disputeDecision]}
                          </div>
                        ) : null}
                        {dispute.projectOutcome ? (
                          <div className="mt-1 text-xs text-muted-foreground">
                            Outcome: {dispute.projectOutcome}
                          </div>
                        ) : null}
                      </td>
                      <td className="px-4 py-5 text-muted-foreground">
                        {formatDateTime(dispute.createdAt)}
                      </td>
                      <td className="px-4 py-5">
                        <div className="flex flex-wrap justify-end gap-2">
                          <Button
                            type="button"
                            variant={isClosed ? "outline" : "default"}
                            disabled={isClosed || resolveMutation.isPending}
                            onClick={() => setResolveTarget(dispute)}
                          >
                            {isClosed ? (
                              <XCircle className="size-4" />
                            ) : (
                              <CheckCircle2 className="size-4" />
                            )}
                            {isClosed ? "Closed" : "Resolve"}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t px-6 py-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>
              Page {(meta?.page ?? page) + 1}
              {meta ? ` | ${meta.currentElements} items` : ""}
            </span>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasPrevious || disputesQuery.isFetching}
                onClick={() => setPage((current) => Math.max(current - 1, 0))}
              >
                Previous
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={!meta?.hasNext || disputesQuery.isFetching}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {resolveTarget ? (
        <ResolveDisputeDialog
          key={resolveTarget.disputeId}
          open={Boolean(resolveTarget)}
          dispute={resolveTarget}
          isPending={resolveMutation.isPending}
          onOpenChange={(open) => {
            if (!open) setResolveTarget(null);
          }}
          onResolve={handleResolve}
        />
      ) : null}
    </section>
  );
}

export default AdminDisputesDashboard;
