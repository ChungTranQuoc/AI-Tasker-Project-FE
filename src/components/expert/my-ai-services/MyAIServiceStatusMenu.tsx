import { CheckCircle2, CircleOff } from "lucide-react";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { formatAIServiceStatus } from "@/lib/aiServiceFormat";
import type { EditableAIServiceStatus } from "@/services/updateAIServiceStatusApi";
import type { AIServiceStatus } from "@/types/aiService.type";

const AI_SERVICE_STATUS_OPTIONS: EditableAIServiceStatus[] = [
  "OPEN",
  "CLOSED",
];

const statusIcons = {
  OPEN: CheckCircle2,
  CLOSED: CircleOff,
} satisfies Record<EditableAIServiceStatus, typeof CheckCircle2>;

type MyAIServiceStatusMenuProps = {
  currentStatus?: AIServiceStatus;
  isPending: boolean;
  onStatusChange: (status: EditableAIServiceStatus) => void;
};

function MyAIServiceStatusMenu({
  currentStatus,
  isPending,
  onStatusChange,
}: MyAIServiceStatusMenuProps) {
  return (
    <>
      {AI_SERVICE_STATUS_OPTIONS.map((status) => {
        const Icon = statusIcons[status];

        return (
          <DropdownMenuItem
            key={status}
            disabled={isPending || currentStatus === status}
            onClick={() => onStatusChange(status)}
          >
            <Icon className="size-4" />
            Set {formatAIServiceStatus(status)}
          </DropdownMenuItem>
        );
      })}
    </>
  );
}

export default MyAIServiceStatusMenu;
