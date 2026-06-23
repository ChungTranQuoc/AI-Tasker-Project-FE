import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCreateInvitation } from "@/hooks/useCreateInvitation";
import type {
  ExpertApplicationResponse,
  JobPostBasicInfo,
} from "@/types/application.type";
import {
  invitationSchema,
  type InvitationFormValues,
} from "@/validation/invitation";

import InvitationDetailsFields from "./InvitationDetailsFields";
import InvitationTerms from "./InvitationTerms";
import {
  buildInvitationPayload,
  createInvitationDefaultValues,
} from "../../../../../utils/invitationForm.utils";

type InvitationDialogProps = {
  jobPost: JobPostBasicInfo;
  application: ExpertApplicationResponse;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Form xác nhận invitation. Dữ liệu được tự điền nhưng client có thể sửa
 * trước khi đồng ý điều khoản và gửi.
 */
function InvitationDialog({
  jobPost,
  application,
  open,
  onOpenChange,
}: InvitationDialogProps) {
  const defaultValues = useMemo(
    () => createInvitationDefaultValues(jobPost, application),
    [jobPost, application],
  );
  const form = useForm<InvitationFormValues>({
    resolver: zodResolver(invitationSchema),
    mode: "onBlur",
    defaultValues,
  });
  const acceptedTerms = useWatch({
    control: form.control,
    name: "clientAcceptedTerms",
  });

  const invitationMutation = useCreateInvitation({
    onSuccess: () => {
      onOpenChange(false);
      form.reset(defaultValues);
    },
  });

  /**
   * Mỗi lần mở dialog, lấy lại dữ liệu mới nhất của job post/application.
   */
  useEffect(() => {
    if (open) form.reset(defaultValues);
  }, [defaultValues, form, open]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (invitationMutation.isPending) return;
    onOpenChange(nextOpen);
  };

  const handleSubmit = (values: InvitationFormValues) => {
    invitationMutation.mutate(buildInvitationPayload(values));
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto p-0 sm:max-w-3xl">
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogHeader className="border-b px-6 py-5">
            <DialogTitle className="text-xl">
              Invite {application.expertName ?? "Expert"}
            </DialogTitle>
            <DialogDescription>
              Review and adjust the final project details before sending the
              invitation.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 px-6 py-5">
            <InvitationDetailsFields
              form={form}
              disabled={invitationMutation.isPending}
            />
            <InvitationTerms
              form={form}
              disabled={invitationMutation.isPending}
            />
          </div>

          <div className="sticky bottom-0 flex justify-end gap-3 border-t bg-background px-6 py-4">
            <Button
              type="button"
              variant="ghost"
              disabled={invitationMutation.isPending}
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                invitationMutation.isPending || acceptedTerms !== true
              }
            >
              <Send className="size-4" />
              {invitationMutation.isPending
                ? "Sending..."
                : "Send Invitation"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default InvitationDialog;
