import { Pencil } from "lucide-react";

import {
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import { formatAIServiceStatus } from "@/lib/aiServiceFormat";
import type { EditableAIServiceStatus } from "@/services/updateAIServiceStatusApi";
import type { AIServiceStatus } from "@/types/aiService.type";

const AI_SERVICE_STATUS_OPTIONS: EditableAIServiceStatus[] = [
  "OPEN",
  "CLOSED",
  "DELETED",
];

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
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className="min-w-36 whitespace-nowrap">
        <Pencil className="size-4" /> Edit status
      </DropdownMenuSubTrigger>

      <DropdownMenuSubContent className="min-w-36">
        {AI_SERVICE_STATUS_OPTIONS.map((status) => (
          <DropdownMenuItem
            key={status}
            disabled={isPending || currentStatus === status}
            onClick={() => onStatusChange(status)}
          >
            <Pencil className="size-4" /> Set {formatAIServiceStatus(status)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

export default MyAIServiceStatusMenu;


