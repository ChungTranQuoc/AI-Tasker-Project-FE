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

  return new Intl.DateTimeFormat("en", {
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
            Admin Review
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Expert Verifications
          </h1>
          <p className="mt-1 text-muted-foreground">
            Review submitted certificates before experts can accept projects or publish services.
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
          Refresh
        </Button>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="app-contained-table">
            <table className="w-full text-[13px]">
              <thead className="bg-muted/50">
                <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-4">Expert</th>
                  <th className="px-4 py-4">Certificate</th>
                  <th className="px-4 py-4">Status</th>
                  <th className="px-4 py-4">Submitted</th>
                  <th className="px-4 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {verificationsQuery.isLoading ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-10">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Spinner />
                        Loading submitted verifications...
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
                          No submitted certificates
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          New expert certificate submissions will appear here.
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
                        {verification.expertName || "Unknown expert"}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {verification.expertEmail || "No email"}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Profile #{verification.expertProfileId ?? "N/A"}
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
                          Open certificate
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
                        {verification.verificationStatus}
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
                          Reject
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
                          Approve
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
        title="Approve expert certificate?"
        description="The expert will be allowed to send proposals, accept invitations, and publish AI services."
        confirmLabel="Approve"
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
            <DialogTitle>Reject certificate</DialogTitle>
            <DialogDescription>
              Add a clear reason so the expert knows what to resubmit.
            </DialogDescription>
          </DialogHeader>

          <Textarea
            value={rejectReason}
            onChange={(event) => setRejectReason(event.target.value)}
            placeholder="Certificate is expired, blurry, or does not match the expert profile..."
            className="min-h-32"
          />

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={rejectMutation.isPending}
              onClick={closeRejectDialog}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={rejectMutation.isPending || !rejectReason.trim()}
              onClick={handleReject}
            >
              {rejectMutation.isPending ? "Rejecting..." : "Reject"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default AdminExpertVerifications;
