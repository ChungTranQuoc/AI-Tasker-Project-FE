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
      toast.error("Vui lòng nhập lý do tranh chấp");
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
      <DialogContent className="grid max-h-[min(90vh,720px)] !w-[min(720px,calc(100vw-2rem))] !max-w-none grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden p-0">
        <DialogHeader className="border-b px-5 py-4 sm:px-6">
          <DialogTitle className="flex items-center gap-2">
            <Flag className="size-4" />
            Mở tranh chấp dự án
          </DialogTitle>
          <DialogDescription>
            Gửi vụ việc để quản trị viên xem xét. Dự án sẽ tạm dừng khi tranh chấp đang mở.
          </DialogDescription>
        </DialogHeader>

        <div className="min-h-0 overflow-y-auto px-5 py-4 sm:px-6">
          <div className="space-y-4">
            {projectTitle ? (
              <div className="min-w-0 rounded-md border bg-muted/40 px-3 py-2.5 text-sm">
                <span className="font-semibold">Dự án:</span> {projectTitle}
              </div>
            ) : null}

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
                    Đính kèm sản phẩm bàn giao mới nhất #{latestDeliverableId}
                  </span>
                  <span className="text-muted-foreground">
                    Quản trị viên có thể dùng sản phẩm bàn giao này làm bối cảnh tranh chấp.
                  </span>
                </span>
              </label>
            ) : null}

            <div className="flex gap-3 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" />
              <p>
                Sau khi gửi, các thao tác cột mốc sẽ tạm dừng cho đến khi quản trị viên từ chối hoặc giải quyết tranh chấp.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Lý do</label>
              <RichTextEditor
                value={reason}
                disabled={isSubmitting}
                placeholder="Mô tả sự việc và nội dung quản trị viên cần xem xét."
                minHeightClassName="min-h-32"
                ariaLabel="Lý do tranh chấp"
                onChange={setReason}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold">Bằng chứng</label>
              <RichTextEditor
                value={evidence}
                disabled={isSubmitting}
                placeholder="Thêm liên kết, ghi chú, tiêu chí nghiệm thu và nội dung tin nhắn đã sao chép."
                minHeightClassName="min-h-28"
                ariaLabel="Bằng chứng tranh chấp"
                onChange={setEvidence}
              />
            </div>
          </div>
        </div>

        <DialogFooter className="m-0 border-t bg-muted/25 px-5 py-3 sm:px-6">
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            className="h-10 min-w-28 rounded-md border-border bg-background px-5 text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-orange-50"
            onClick={() => onOpenChange(false)}
          >
            Hủy
          </Button>
          <Button
            type="button"
            disabled={isSubmitting}
            className="h-10 min-w-36 rounded-md px-5 text-sm font-bold shadow-md shadow-primary/25"
            onClick={handleSubmit}
          >
            {isSubmitting ? <Spinner /> : <Flag className="size-4" />}
            Gửi tranh chấp
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDisputeDialog;
