import { useMemo, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ReceiptText } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import InvoiceDialog from "@/components/payments/InvoiceDialog";
import PaymentMethodDialog from "@/components/payments/PaymentMethodDialog";
import SepayPaymentResponseCard from "@/components/payments/SepayPaymentResponseCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useClientInvitations } from "@/hooks/useInvitations";
import { useJobPostApplications } from "@/hooks/useJobPostApplications";
import { ROUTES } from "@/models/routePath";
import { applicationApi } from "@/services/applicationApi";
import { paymentApi } from "@/services/paymentApi";
import type { ApiError } from "@/types/ApiError.type";
import type {
  ExpertApplicationResponse,
  JobPostBasicInfo,
  JobPostApplicationsResponse,
} from "@/types/application.type";
import type {
  InvoiceResponse,
  PaymentMethod,
  SepayPurchasePaymentResponse,
} from "@/types/payment.type";
import type { ProjectCard } from "@/types/project.type";
import {
  getPaymentErrorMessage,
  isInsufficientBalanceError,
} from "@/utils/paymentError";

import { filterApplicationsByTab } from "../../../../utils/jobPostApplications.utils";
import JobPostApplicationsList from "./JobPostApplicationsList";
import JobPostApplicationsTabs from "./JobPostApplicationsTabs";
import type { ApplicationsTab } from "./jobPostApplications.types";

const activeInvitationStatuses = new Set(["PENDING", "ACCEPTED"]);

type JobPostApplicationsDialogProps = {
  jobPost: JobPostBasicInfo;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  relatedProject?: ProjectCard | null;
};

function JobPostApplicationsDialog({
  jobPost,
  open,
  onOpenChange,
  relatedProject,
}: JobPostApplicationsDialogProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<ApplicationsTab>("all");
  const [latestInvoice, setLatestInvoice] = useState<InvoiceResponse | null>(
    null,
  );
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [latestSepayPayment, setLatestSepayPayment] =
    useState<SepayPurchasePaymentResponse | null>(null);
  const [paymentApplication, setPaymentApplication] =
    useState<ExpertApplicationResponse | null>(null);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const { applications, isLoading, isError, refetch } = useJobPostApplications({
    jobPostId: jobPost.jobPostId,
    enabled: open,
  });
  const clientInvitationsQuery = useClientInvitations(open);

  const unlockMutation = useMutation<
    ExpertApplicationResponse,
    ApiError,
    number
  >({
    mutationFn: applicationApi.unlockProposal,
    onSuccess: async (response) => {
      const unlockedApplication: ExpertApplicationResponse = {
        ...response,
        proposal: response.proposal
          ? {
              ...response.proposal,
              isUnlocked: true,
            }
          : response.proposal,
      };

      const mergeUnlockedApplication = (
        currentApplications: JobPostApplicationsResponse | undefined,
      ): JobPostApplicationsResponse => {
        if (!currentApplications?.length) {
          return [unlockedApplication];
        }

        const hasUnlockedApplication = currentApplications.some(
          (application) =>
            application.applicationId === unlockedApplication.applicationId,
        );

        if (!hasUnlockedApplication) {
          return [unlockedApplication, ...currentApplications];
        }

        return currentApplications.map((application) =>
          application.applicationId === unlockedApplication.applicationId
            ? {
                ...application,
                ...unlockedApplication,
                proposal:
                  unlockedApplication.proposal ?? application.proposal,
              }
            : application,
        );
      };

      queryClient.setQueryData<JobPostApplicationsResponse>(
        ["job-post-applications", jobPost.jobPostId],
        mergeUnlockedApplication,
      );
      queryClient.setQueryData<JobPostApplicationsResponse>(
        ["job-post-applications", jobPost.jobPostId, "bell"],
        mergeUnlockedApplication,
      );

      const issuedInvoice = response.invoice ?? null;

      setLatestInvoice(issuedInvoice);
      setIsInvoiceOpen(Boolean(issuedInvoice));
      setPaymentApplication(null);
      setPaymentOpen(false);
      setActiveTab("unlocked");
      toast.success("Proposal unlocked");
      await queryClient.invalidateQueries({
        queryKey: ["job-post-applications", jobPost.jobPostId],
      });
    },
    onError: (error) => {
      const message = getPaymentErrorMessage(error);
      toast.error(message);

      if (isInsufficientBalanceError(error)) {
        navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.WALLET}`);
      }
    },
  });

  const sepayUnlockMutation = useMutation<
    SepayPurchasePaymentResponse,
    ApiError,
    number
  >({
    mutationFn: paymentApi.createSepayProposalPayment,
    onSuccess: (response) => {
      setLatestSepayPayment(response);
      setPaymentApplication(null);
      setPaymentOpen(false);
      toast.success("SePay proposal payment created");
    },
    onError: (error) => {
      toast.error(getPaymentErrorMessage(error));
    },
  });

  const filteredApplications = useMemo(
    () => filterApplicationsByTab(applications, activeTab),
    [applications, activeTab],
  );
  const invitedApplicationIds = useMemo(() => {
    return new Set(
      (clientInvitationsQuery.data ?? [])
        .filter(
          (invitation) =>
            invitation.jobPostId === jobPost.jobPostId &&
            activeInvitationStatuses.has(invitation.invitationStatus),
        )
        .map((invitation) => invitation.applicationId),
    );
  }, [clientInvitationsQuery.data, jobPost.jobPostId]);
  const projectWorkflowStatus = String(
    relatedProject?.workflowStatus ?? relatedProject?.projectStatus ?? "",
  ).toUpperCase();
  const jobPostStatus = String(jobPost.jobPostStatus ?? "").toUpperCase();
  const hasStartedProject =
    relatedProject?.canOpenWorkspace === true ||
    projectWorkflowStatus === "ACTIVE" ||
    projectWorkflowStatus === "COMPLETED";
  const isReadOnly = hasStartedProject || jobPostStatus === "CLOSED";

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setActiveTab("all");
      setLatestInvoice(null);
      setIsInvoiceOpen(false);
      setLatestSepayPayment(null);
      setPaymentApplication(null);
      setPaymentOpen(false);
    }
    onOpenChange(nextOpen);
  };

  const handleUnlock = (application: ExpertApplicationResponse) => {
    if (isReadOnly) {
      toast.info("This job already has an active or completed project.");
      return;
    }

    if (!application.proposal?.proposalId) {
      toast.error("Proposal is not available");
      return;
    }

    setPaymentApplication(application);
    setPaymentOpen(true);
  };

  const handlePaymentOpenChange = (nextOpen: boolean) => {
    setPaymentOpen(nextOpen);

    if (!nextOpen) {
      setPaymentApplication(null);
    }
  };

  const handlePaymentMethod = (method: PaymentMethod) => {
    if (!paymentApplication) return;

    const proposalId = paymentApplication.proposal?.proposalId;

    if (!proposalId) {
      toast.error("Proposal is not available");
      return;
    }

    if (method === "SEPAY") {
      sepayUnlockMutation.mutate(proposalId);
      return;
    }

    setLatestSepayPayment(null);
    unlockMutation.mutate(proposalId);
  };

  const totalCount = applications.length;

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="max-h-[85vh] gap-0 overflow-hidden p-0 sm:max-w-2xl lg:max-w-3xl">
          <DialogHeader className="px-6 py-4">
            <DialogTitle>
              Applications for:{" "}
              <span className="font-bold">{jobPost.title}</span>
            </DialogTitle>

            <p className="text-sm text-muted-foreground">
              <Badge variant="secondary" className="mr-2 text-xs">
                {totalCount}
              </Badge>
              {totalCount === 1
                ? "expert has applied to this post"
                : "experts have applied to this post"}
            </p>
            {isReadOnly ? (
              <p className="mt-2 rounded-md border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700">
                This application list is view-only because the job is closed or
                already connected to an active project.
              </p>
            ) : null}
          </DialogHeader>

          <Separator />

          <div
            className="overflow-y-auto"
            style={{ maxHeight: "calc(85vh - 104px)" }}
          >
            <JobPostApplicationsTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />

            {latestInvoice ? (
              <div className="px-6 py-4">
                <div className="flex flex-col gap-3 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold">Invoice issued</p>
                    <p className="mt-1 text-emerald-700">
                      The proposal unlock payment has been recorded.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    className="border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100"
                    onClick={() => setIsInvoiceOpen(true)}
                  >
                    <ReceiptText className="size-4" />
                    View invoice
                  </Button>
                </div>
              </div>
            ) : null}

            {latestSepayPayment ? (
              <div className="px-6 py-4">
                <SepayPaymentResponseCard
                  payment={latestSepayPayment}
                  title="Proposal SePay payment"
                  itemTitle="Proposal unlock payment"
                  itemDescription={jobPost.title}
                />
              </div>
            ) : null}

            <div className="px-6 pb-6">
              <JobPostApplicationsList
                jobPost={jobPost}
                applications={filteredApplications}
                activeTab={activeTab}
                isLoading={isLoading}
                isError={isError}
                isReadOnly={isReadOnly}
                invitedApplicationIds={invitedApplicationIds}
                isCheckingInvitations={clientInvitationsQuery.isLoading}
                onRetry={() => {
                  void refetch();
                }}
                onUnlock={handleUnlock}
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <PaymentMethodDialog
        open={paymentOpen}
        onOpenChange={handlePaymentOpenChange}
        title="Unlock proposal"
        description="Choose how you want to pay to unlock this proposal."
        amount={paymentApplication?.proposal?.priceToUnlock}
        paymentSubject={paymentApplication?.proposal?.title ?? jobPost.title}
        paymentDescription={paymentApplication?.expertName ?? undefined}
        referenceLabel="Proposal"
        referenceValue={paymentApplication?.proposal?.proposalId}
        isSubmitting={unlockMutation.isPending || sepayUnlockMutation.isPending}
        onConfirm={handlePaymentMethod}
      />

      <InvoiceDialog
        invoice={latestInvoice}
        open={isInvoiceOpen}
        onOpenChange={setIsInvoiceOpen}
        title="Proposal unlock invoice"
        panelTitle="Proposal invoice"
        description="Review the invoice created for this proposal unlock payment."
      />
    </>
  );
}

export default JobPostApplicationsDialog;
