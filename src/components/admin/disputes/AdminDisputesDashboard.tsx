import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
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
import { myProjectsQueryKey } from "@/hooks/useMyProjects";
import { walletQueryKeys } from "@/hooks/useWalletDashboard";
import { disputeApi } from "@/services/disputeApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  AdminDisputeFilterRequest,
  DisputeDecision,
  DisputeResponse,
  DisputeStatus,
  ResolveDisputeRequest,
} from "@/types/dispute.type";
import type { PaginationResult } from "@/types/pagination.type";

const adminDisputesQueryKey = ["admin", "disputes"] as const;
const PAGE_SIZE = 20;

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
  REJECT: "Reject dispute",
};

const statusClassNames: Record<DisputeStatus, string> = {
  OPEN: "border-red-200 bg-red-50 text-red-700",
  UNDER_REVIEW: "border-amber-200 bg-amber-50 text-amber-700",
  RESOLVED: "border-emerald-200 bg-emerald-50 text-emerald-700",
  REJECTED: "border-slate-200 bg-slate-50 text-slate-700",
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
  const [decision, setDecision] =
    useState<DisputeDecision>("RELEASE_EXPERT");
  const [refundAmount, setRefundAmount] = useState("0");
  const [releaseAmount, setReleaseAmount] = useState(String(heldAmount));
  const [response, setResponse] = useState("");

  const applyDecision = (nextDecision: DisputeDecision) => {
    setDecision(nextDecision);

    if (nextDecision === "RELEASE_EXPERT") {
      setRefundAmount("0");
      setReleaseAmount(String(heldAmount));
    }

    if (nextDecision === "REFUND_CLIENT") {
      setRefundAmount(String(heldAmount));
      setReleaseAmount("0");
    }

    if (nextDecision === "REJECT") {
      setRefundAmount("0");
      setReleaseAmount("0");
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

    const refund = Number(refundAmount);
    const release = Number(releaseAmount);

    if (
      !Number.isFinite(refund) ||
      !Number.isFinite(release) ||
      refund < 0 ||
      release < 0
    ) {
      toast.error("Refund and release amounts must be valid non-negative numbers");
      return;
    }

    if (Math.abs(refund + release - heldAmount) > 0.01) {
      toast.error("Refund + release must equal held escrow amount");
      return;
    }

    onResolve({
      decision,
      refundAmount: refund,
      releaseAmount: release,
      response: responseText,
    });
  };

  const amountsEditable = decision === "SPLIT";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Resolve dispute</DialogTitle>
          <DialogDescription>
            Choose who receives the escrow. This action closes the dispute and
            notifies both project participants.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="rounded-md border bg-muted/40 p-3 text-sm">
            <div className="font-semibold">
              {dispute?.projectTitle ?? "Project"}
            </div>
            <div className="mt-1 text-muted-foreground">
              Held escrow: {formatWalletMoney(heldAmount)}
            </div>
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
                type="number"
                min={0}
                step={1000}
                value={refundAmount}
                disabled={isPending || !amountsEditable}
                onChange={(event) => setRefundAmount(event.target.value)}
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold">Release to expert</span>
              <Input
                type="number"
                min={0}
                step={1000}
                value={releaseAmount}
                disabled={isPending || !amountsEditable}
                onChange={(event) => setReleaseAmount(event.target.value)}
              />
            </label>
          </div>

          {decision === "SPLIT" ? (
            <p className="text-xs text-muted-foreground">
              Split mode requires refund + release to equal{" "}
              {formatWalletMoney(heldAmount)}.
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

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="button" disabled={isPending} onClick={handleSubmit}>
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
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1120px] text-sm">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-6 py-4">Case</th>
                  <th className="px-6 py-4">Parties</th>
                  <th className="px-6 py-4">Reason</th>
                  <th className="px-6 py-4">Escrow</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Created</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {disputesQuery.isLoading ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Loading disputes...
                      </div>
                    </td>
                  </tr>
                ) : null}

                {!disputesQuery.isLoading && disputes.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-16">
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

                  return (
                    <tr
                      key={dispute.disputeId}
                      className="border-t transition-colors hover:bg-muted/30"
                    >
                      <td className="px-6 py-5">
                        <div className="font-semibold">
                          #{dispute.disputeId} - {dispute.projectTitle}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Project #{dispute.projectId}
                          {dispute.deliverableId
                            ? ` | Deliverable #${dispute.deliverableId}`
                            : ""}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <div className="font-medium">
                          Reporter: {dispute.reporterName ?? "Unknown"}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Against: {dispute.reportedAgainstName ?? "Unknown"}
                        </div>
                      </td>
                      <td className="max-w-[320px] px-6 py-5">
                        <p className="line-clamp-2 leading-5">
                          {dispute.reason}
                        </p>
                        {dispute.evidence ? (
                          <p className="mt-2 line-clamp-1 text-xs text-muted-foreground">
                            Evidence: {dispute.evidence}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-6 py-5">
                        <div className="font-semibold text-primary">
                          Held: {formatWalletMoney(dispute.escrowHeldAmount ?? 0)}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Refund {formatWalletMoney(dispute.refundAmount ?? 0)}
                          {" | "}
                          Release {formatWalletMoney(dispute.releaseAmount ?? 0)}
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <Badge className={statusClassNames[dispute.disputeStatus]}>
                          {statusLabels[dispute.disputeStatus]}
                        </Badge>
                        {dispute.disputeDecision ? (
                          <div className="mt-2 text-xs text-muted-foreground">
                            {decisionLabels[dispute.disputeDecision]}
                          </div>
                        ) : null}
                      </td>
                      <td className="px-6 py-5 text-muted-foreground">
                        {formatDateTime(dispute.createdAt)}
                      </td>
                      <td className="px-6 py-5">
                        <div className="flex justify-end">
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
