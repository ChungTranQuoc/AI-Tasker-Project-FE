import { useState } from "react";
import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import type {
  AdminContentModerationPayload,
  ModerationTarget,
} from "@/features/admin/content-moderation/types/adminContentModeration.type";

type ModerationDialogProps = {
  isPending: boolean;
  target: ModerationTarget;
  onConfirm: (payload: AdminContentModerationPayload) => void;
  onOpenChange: (open: boolean) => void;
};

function ModerationDialog({
  isPending,
  target,
  onConfirm,
  onOpenChange,
}: ModerationDialogProps) {
  const [banOwner, setBanOwner] = useState(false);
  const [reason, setReason] = useState("");
  const title =
    target.type === "JOB_POST" ? target.item.title : target.item.serviceName;
  const owner =
    target.type === "JOB_POST"
      ? target.item.clientName ?? target.item.clientEmail ?? "Khách hàng"
      : target.item.expertName ?? target.item.expertEmail ?? "Chuyên gia";

  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent className="!w-[min(760px,calc(100vw-2rem))] !max-w-none">
        <DialogHeader>
          <DialogTitle>Gỡ nội dung</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="rounded-md border bg-muted/40 p-3 text-sm">
            <div className="break-words font-semibold">{title}</div>
            <div className="mt-1 break-words text-muted-foreground">
              Chủ sở hữu: {owner}
            </div>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-semibold">Lý do gửi tới người dùng</span>
            <Textarea
              rows={4}
              value={reason}
              disabled={isPending}
              placeholder="Giải thích lý do nội dung này bị gỡ."
              onChange={(event) => setReason(event.target.value)}
            />
          </label>

          <label className="flex items-start gap-3 rounded-md border p-3 text-sm">
            <Checkbox
              checked={banOwner}
              disabled={isPending}
              onCheckedChange={(checked) => setBanOwner(checked === true)}
            />
            <span>
              <span className="block font-semibold">Khóa tài khoản chủ sở hữu</span>
              <span className="text-muted-foreground">
                Nội dung vẫn sẽ bị gỡ dù có khóa tài khoản hay không.
              </span>
            </span>
          </label>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => onOpenChange(false)}
          >
            Hủy
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={isPending}
            onClick={() =>
              onConfirm({
                banOwner,
                reason: reason.trim() || undefined,
              })
            }
          >
            {isPending ? <Spinner /> : <Trash2 className="size-4" />}
            Gỡ bỏ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ModerationDialog;
