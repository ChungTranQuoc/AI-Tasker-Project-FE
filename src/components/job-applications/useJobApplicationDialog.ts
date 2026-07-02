import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useSubmitJobApplication } from "@/hooks/useSubmitJobApplication";
import {
  applicationSchema,
  defaultApplicationValues,
  type ApplicationFormValues,
  type ProposalFormValues,
} from "@/validation/jobApplication";

import { buildApplicationPayload } from "./buildApplicationPayload";

export type JobApplicationDialogStep = "application" | "proposal";

type UseJobApplicationDialogOptions = {
  jobPostId: number | null;
  onOpenChange: (open: boolean) => void;
};

/**
 * Quản lý toàn bộ state và hành động của flow apply job.
 * Tách hook này giúp JobApplicationDialog chỉ còn trách nhiệm render UI.
 */
export function useJobApplicationDialog({
  jobPostId,
  onOpenChange,
}: UseJobApplicationDialogOptions) {
  const [step, setStep] =
    useState<JobApplicationDialogStep>("application");
  const [proposalDraft, setProposalDraft] =
    useState<ProposalFormValues | null>(null);
  const [attachedProposal, setAttachedProposal] =
    useState<ProposalFormValues | null>(null);

  /**
   * Form đặt ở hook cha nên dữ liệu application không bị mất khi đổi step.
   */
  const applicationForm = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    mode: "onBlur",
    defaultValues: defaultApplicationValues,
  });

  /**
   * Đưa dialog về trạng thái ban đầu sau khi đóng hoặc gửi form thành công.
   */
  const resetDialogState = () => {
    applicationForm.reset(defaultApplicationValues);
    setProposalDraft(null);
    setAttachedProposal(null);
    setStep("application");
  };

  /**
   * Đóng dialog và xóa toàn bộ dữ liệu tạm.
   */
  const closeDialog = () => {
    resetDialogState();
    onOpenChange(false);
  };

  const submitMutation = useSubmitJobApplication({
    onSuccess: closeDialog,
  });

  /**
   * Đồng bộ sự kiện đóng/mở từ component Dialog với state của page cha.
   */
  const handleDialogOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      closeDialog();
      return;
    }

    onOpenChange(true);
  };

  /**
   * Lưu proposal đã validate và quay lại bước application.
   */
  const submitProposal = (values: ProposalFormValues) => {
    setProposalDraft(values);
    setAttachedProposal(values);
    setStep("application");
  };

  /**
   * Giữ nội dung proposal chưa validate để người dùng có thể sửa tiếp.
   */
  const saveProposalDraft = (draft: ProposalFormValues) => {
    setProposalDraft(draft);
    setStep("application");
  };

  /**
   * Xóa cả proposal đã attach và bản nháp liên quan.
   */
  const removeProposal = () => {
    setAttachedProposal(null);
    setProposalDraft(null);
  };

  /**
   * Chuẩn hóa dữ liệu gửi đi rồi gọi mutation gửi application.
   */
  const submitApplication = (values: ApplicationFormValues) => {
    if (jobPostId === null) return;

    submitMutation.mutate({
      jobPostId,
      payload: buildApplicationPayload(values, attachedProposal),
    });
  };

  return {
    applicationForm,
    attachedProposal,
    closeDialog,
    handleDialogOpenChange,
    isSubmitting: submitMutation.isPending,
    openProposalForm: () => setStep("proposal"),
    proposalDraft,
    removeProposal,
    saveProposalDraft,
    step,
    submitApplication,
    submitProposal,
  };
}
