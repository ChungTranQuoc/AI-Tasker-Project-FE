import { useState } from "react";
import { AlertTriangle, Flag } from "lucide-react";
import { toast } from "react-toastify";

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
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import type { CreateDisputeRequest } from "@/types/dispute.type";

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
    const trimmedReason = reason.trim();

    if (!trimmedReason) {
      toast.error("Please enter the dispute reason");
      return;
    }

    onSubmit({
      reason: trimmedReason,
      evidence: evidence.trim() || null,
      deliverableId:
        attachDeliverable && latestDeliverableId ? latestDeliverableId : null,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Flag className="size-4" />
            Open Project Dispute
          </DialogTitle>
          <DialogDescription>
            Send the case to admin review. The project will pause while the
            dispute is open.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {projectTitle ? (
            <div className="rounded-md border bg-muted/40 px-3 py-2 text-sm">
              <span className="font-semibold">Project:</span> {projectTitle}
            </div>
          ) : null}

          <label className="space-y-2">
            <span className="text-sm font-semibold">Reason</span>
            <Textarea
              rows={5}
              value={reason}
              disabled={isSubmitting}
              placeholder="Describe what happened and what admin should review."
              onChange={(event) => setReason(event.target.value)}
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-semibold">Evidence</span>
            <Textarea
              rows={4}
              value={evidence}
              disabled={isSubmitting}
              placeholder="Links, notes, acceptance criteria, screenshots, or files already shared in messages."
              onChange={(event) => setEvidence(event.target.value)}
            />
          </label>

          {latestDeliverableId ? (
            <label className="flex items-start gap-3 rounded-md border p-3 text-sm">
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

          <div className="flex gap-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            <AlertTriangle className="mt-0.5 size-4 shrink-0" />
            <p>
              After submission, milestone actions are paused until admin rejects
              or resolves the dispute.
            </p>
          </div>
        </div>

        <DialogFooter>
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
