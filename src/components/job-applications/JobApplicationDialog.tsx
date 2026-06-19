import { useSubmitJobApplication } from "@/hooks/useSubmitJobApplication";
import type { ExpertApplicationRequest } from "@/types/application.type";
import { plainTextToHtml, serializeTechnologies } from "@/utils/proposalContent";
import { applicationSchema, defaultApplicationValues, defaultProposalValues, type ApplicationFormValues, type ProposalFormValues } from "@/validation/jobApplication";
import { zodResolver } from "@hookform/resolvers/zod";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Dialog, DialogContent } from "../ui/dialog";
import ApplicationForm from "./ApplicationForm";
import ProposalForm from "./ProposalForm";

type DialogStep = "application" | "proposal";

type JobApplicationDialogProps = {
  jobPostId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function JobApplicationDialog({
  jobPostId,
  open,
  onOpenChange,
}: JobApplicationDialogProps) {
  const [step, setStep] = useState<DialogStep>("application");

  /**
   * proposalDraft:
   * Lưu cả proposal đang nhập dở khi người dùng bấm Back.
   */
  const [proposalDraft, setProposalDraft] = useState<ProposalFormValues | null>(
    null,
  );

  /**
   * attachedProposal:
   * Chỉ có giá trị sau khi Proposal Form validate thành công
   * và người dùng bấm Submit Proposal.
   */
  const [attachedProposal, setAttachedProposal] =
    useState<ProposalFormValues | null>(null);

  /**
   * Form Application được tạo tại component cha.
   *
   * Vì thế khi ApplicationForm unmount để chuyển sang ProposalForm,
   * dữ liệu expectedPrice, timeline và message vẫn được giữ.
   */
  const applicationForm = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    mode: "onBlur",
    defaultValues: defaultApplicationValues,
  });

  const resetDialogState = () => {
    applicationForm.reset(defaultApplicationValues);
    setProposalDraft(null);
    setAttachedProposal(null);
    setStep("application");
  };

  const closeDialog = () => {
    resetDialogState();
    onOpenChange(false);
  };

  const submitMutation = useSubmitJobApplication({
    onSuccess: () => {
      // Submit thành công thì đóng dialog và reset toàn bộ form.
      closeDialog();
    },
  });

  const handleDialogOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      closeDialog();
      return;
    }

    onOpenChange(true);
  };

  const handleSubmitProposal = (values: ProposalFormValues) => {
    // Lưu proposal hợp lệ vào application state.
    setProposalDraft(values);
    setAttachedProposal(values);

    // Quay lại bước Application.
    setStep("application");
  };

  const handleBackToApplication = (draft: ProposalFormValues) => {
    // Proposal chưa validate vẫn được giữ dưới dạng draft.
    setProposalDraft(draft);
    setStep("application");
  };

  const handleSubmitApplication = (values: ApplicationFormValues) => {
    if (jobPostId === null) {
      return;
    }

    const payload: ExpertApplicationRequest = {
      expectedPrice: values.expectedPrice,
      estimatedTimeline: values.estimatedTimeline.trim(),

      /**
       * Quan trọng:
       * Backend gọi validateKeywordInput nếu shortMessage khác null.
       * Chuỗi rỗng sẽ bị coi là lỗi FIELD_REQUIRED.
       */
      shortMessage: values.shortMessage?.trim() || null,

      /**
       * Chỉ thêm proposal vào payload khi người dùng đã
       * bấm Submit Proposal.
       */
      proposal: attachedProposal
        ? {
            title: attachedProposal.title.trim(),

            // Đổi array tag thành String cho backend.
            technologies: serializeTechnologies(attachedProposal.technologies),

            // Chuyển nội dung textarea thành HTML string.
            detailContent: plainTextToHtml(attachedProposal.detailContent),

            priceToUnlock: attachedProposal.priceToUnlock,
          }
        : undefined,
    };

    submitMutation.mutate({
      jobPostId,
      payload,
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogOpenChange}>
      <DialogContent
        className={
          step === "proposal"
            ? "max-h-[90vh] gap-0 overflow-y-auto p-0 sm:max-w-5xl"
            : "gap-0 overflow-hidden p-0 sm:max-w-lg"
        }
      >
        {step === "application" ? (
          <ApplicationForm
            form={applicationForm}
            proposal={attachedProposal}
            isSubmitting={submitMutation.isPending}
            onSubmit={handleSubmitApplication}
            onCreateProposal={() => setStep("proposal")}
            onRemoveProposal={() => {
              setAttachedProposal(null);
              setProposalDraft(null);
            }}
            onCancel={closeDialog}
          />
        ) : (
          <ProposalForm
            initialValues={
              proposalDraft ?? attachedProposal ?? defaultProposalValues
            }
            onSubmitProposal={handleSubmitProposal}
            onBack={handleBackToApplication}
            onCancel={closeDialog}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

export default JobApplicationDialog;
