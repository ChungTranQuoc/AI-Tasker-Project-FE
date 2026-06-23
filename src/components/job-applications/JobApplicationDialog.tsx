import { defaultProposalValues } from "@/validation/jobApplication";

import { Dialog, DialogContent } from "../ui/dialog";
import ApplicationForm from "./ApplicationForm";
import ProposalForm from "./ProposalForm";
import { useJobApplicationDialog } from "./useJobApplicationDialog";

type JobApplicationDialogProps = {
  jobPostId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Điều phối hai màn hình Application Form và Proposal Form.
 * State, mutation và logic dựng payload được tách sang hook riêng.
 */
function JobApplicationDialog({
  jobPostId,
  open,
  onOpenChange,
}: JobApplicationDialogProps) {
  const dialog = useJobApplicationDialog({
    jobPostId,
    onOpenChange,
  });

  return (
    <Dialog open={open} onOpenChange={dialog.handleDialogOpenChange}>
      <DialogContent
        className={
          dialog.step === "proposal"
            ? "max-h-[90vh] gap-0 overflow-y-auto p-0 sm:max-w-5xl"
            : "gap-0 overflow-hidden p-0 sm:max-w-lg"
        }
      >
        {dialog.step === "application" ? (
          <ApplicationForm
            form={dialog.applicationForm}
            proposal={dialog.attachedProposal}
            isSubmitting={dialog.isSubmitting}
            onSubmit={dialog.submitApplication}
            onCreateProposal={dialog.openProposalForm}
            onRemoveProposal={dialog.removeProposal}
            onCancel={dialog.closeDialog}
          />
        ) : (
          <ProposalForm
            initialValues={
              dialog.proposalDraft ??
              dialog.attachedProposal ??
              defaultProposalValues
            }
            onSubmitProposal={dialog.submitProposal}
            onBack={dialog.saveProposalDraft}
            onCancel={dialog.closeDialog}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

export default JobApplicationDialog;
