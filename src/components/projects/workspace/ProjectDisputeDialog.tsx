import { useState } from "react";
import { AlertTriangle, Flag } from "lucide-react";
import { toast } from "react-toastify";

import RichTextEditor from "@/components/common/RichTextEditor";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import type { CreateDisputeRequest } from "@/types/dispute.type";
import { richTextToPlainText } from "@/utils/richText";

type ProjectDisputeDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectTitle?: string | null;
  latestDeliverableId?: number | null;
  isSubmitting: boolean;
  onSubmit: (payload: CreateDisputeRequest) => void;
};

const ProjectDisputeDialog = ({
  open,
  onOpenChange,
  projectTitle,
  latestDeliverableId,
  isSubmitting,
  onSubmit,
}: ProjectDisputeDialogProps) => {
  const [reason, setReason] = useState("");
  const [evidence, setEvidence] = useState("");
  const [attachDeliverable, setAttachDeliverable] = useState(
    Boolean(latestDeliverableId),
  );

  const handleSubmit = () => {
    const trimmedReason = richTextToPlainText(reason);

    if (!trimmedReason) {
      toast.error("Please enter the dispute reason");
      return;
    }

    onSubmit({
      reason: reason.trim(),
      evidence: richTextToPlainText(evidence) ? evidence.trim() : null,
      deliverableId:
        attachDeliverable && latestDeliverableId ? latestDeliverableId : null,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="grid max-h-[min(94vh,900px)] !w-[min(1180px,calc(100vw-2rem))] !max-w-none grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden p-0">
        <DialogHeader className="border-b px-6 py-5 lg:px-8">
          <DialogTitle className="flex items-center gap-2">
            <Flag className="size-4" />
            Open Project Dispute
          </DialogTitle>
          <DialogDescription>
            Send the case to admin review. The project will pause while the
            dispute is open.
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto px-6 py-5 lg:px-8">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_390px]">
            <div className="space-y-5 lg:order-2">
              {projectTitle ? (
                <div className="min-w-0 rounded-md border bg-muted/40 px-4 py-3 text-sm">
                  <span className="font-semibold">Project:</span> {projectTitle}
                </div>
              ) : null}

              {latestDeliverableId ? (
                <label className="flex items-start gap-3 rounded-md border p-4 text-sm">
                  <Checkbox
                    checked={attachDeliverable}
                    disabled={isSubmitting}
                    onCheckedChange={(checked) =>
                      setAttachDeliverable(checked === true)
                    }
                  />
                  <span>
                    <span className="block font-semibold">
                      Attach latest deliverable #{latestDeliverableId}
                    </span>
                    <span className="text-muted-foreground">
                      Admin can use this deliverable as dispute context.
                    </span>
                  </span>
                </label>
              ) : null}

              <div className="flex gap-3 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                <p>
                  After submission, milestone actions are paused until admin
                  rejects or resolves the dispute.
                </p>
              </div>
            </div>

            <div className="space-y-5 lg:order-1">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Reason</label>
                <RichTextEditor
                  value={reason}
                  disabled={isSubmitting}
                  placeholder="Describe what happened and what admin should review."
                  minHeightClassName="min-h-72"
                  ariaLabel="Dispute reason"
                  onChange={setReason}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold">Evidence</label>
                <RichTextEditor
                  value={evidence}
                  disabled={isSubmitting}
                  placeholder="Add links, notes, acceptance criteria, and copied message details."
                  minHeightClassName="min-h-56"
                  ariaLabel="Dispute evidence"
                  onChange={setEvidence}
                />
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="border-t bg-muted/25 px-6 py-4 lg:px-8">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="button" disabled={isSubmitting} onClick={handleSubmit}>
            {isSubmitting ? <Spinner /> : <Flag className="size-4" />}
            Submit Dispute
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDisputeDialog;
