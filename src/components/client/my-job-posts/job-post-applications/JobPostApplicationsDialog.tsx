import { useMemo, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import InvoiceSummary from "@/components/payments/InvoiceSummary";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useJobPostApplications } from "@/hooks/useJobPostApplications";
import { ROUTES } from "@/models/routePath";
import { applicationApi } from "@/services/applicationApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  ExpertApplicationResponse,
  JobPostBasicInfo,
} from "@/types/application.type";
import type { InvoiceResponse } from "@/types/payment.type";
import {
  getPaymentErrorMessage,
  isInsufficientBalanceError,
} from "@/utils/paymentError";

import { filterApplicationsByTab } from "../../../../utils/jobPostApplications.utils";
import JobPostApplicationsList from "./JobPostApplicationsList";
import JobPostApplicationsTabs from "./JobPostApplicationsTabs";
import type { ApplicationsTab } from "./jobPostApplications.types";

type JobPostApplicationsDialogProps = {
  jobPost: JobPostBasicInfo;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function JobPostApplicationsDialog({
  jobPost,
  open,
  onOpenChange,
}: JobPostApplicationsDialogProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ApplicationsTab>("all");
  const [latestInvoice, setLatestInvoice] = useState<InvoiceResponse | null>(
    null,
  );
  const { applications, isLoading, isError, refetch } = useJobPostApplications({
    jobPostId: jobPost.jobPostId,
    enabled: open,
  });

  const unlockMutation = useMutation<
    ExpertApplicationResponse,
    ApiError,
    number
  >({
    mutationFn: applicationApi.unlockProposal,
    onSuccess: async (response) => {
      setLatestInvoice(response.invoice ?? null);
      toast.success("Proposal unlocked");
      await refetch();
    },
    onError: (error) => {
      const message = getPaymentErrorMessage(error);
      toast.error(message);

      if (isInsufficientBalanceError(error)) {
        navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.WALLET}`);
      }
    },
  });

  const filteredApplications = useMemo(
    () => filterApplicationsByTab(applications, activeTab),
    [applications, activeTab],
  );

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setActiveTab("all");
      setLatestInvoice(null);
    }
    onOpenChange(nextOpen);
  };

  const handleUnlock = (application: ExpertApplicationResponse) => {
    const proposalId = application.proposal?.proposalId;

    if (!proposalId) {
      toast.error("Proposal is not available");
      return;
    }

    unlockMutation.mutate(proposalId);
  };

  const totalCount = applications.length;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[85vh] gap-0 overflow-hidden p-0 sm:max-w-2xl lg:max-w-3xl">
        <DialogHeader className="px-6 py-4">
          <DialogTitle>
            Applications for: <span className="font-bold">{jobPost.title}</span>
          </DialogTitle>

          <p className="text-sm text-muted-foreground">
            <Badge variant="secondary" className="mr-2 text-xs">
              {totalCount}
            </Badge>
            expert{totalCount !== 1 ? "s" : ""} have applied to this post
          </p>
        </DialogHeader>

        <Separator />

        <JobPostApplicationsTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {latestInvoice ? (
          <div className="px-6 py-4">
            <InvoiceSummary invoice={latestInvoice} />
          </div>
        ) : null}

        <div
          className="overflow-y-auto px-6 pb-6"
          style={{ maxHeight: "calc(85vh - 160px)" }}
        >
          <JobPostApplicationsList
            jobPost={jobPost}
            applications={filteredApplications}
            activeTab={activeTab}
            isLoading={isLoading}
            isError={isError}
            onRetry={() => {
              void refetch();
            }}
            onUnlock={handleUnlock}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default JobPostApplicationsDialog;
