import { Eye, EyeOff, Pencil } from "lucide-react";

import {
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import type { EditableJobPostStatus } from "@/services/updateJobPostStatusApi";

const JOB_POST_STATUS_OPTIONS: Array<{
  status: EditableJobPostStatus;
  label: string;
  Icon: typeof Eye;
  className?: string;
}> = [
  {
    status: "OPEN",
    label: "Đặt thành công khai",
    Icon: Eye,
    className: "text-emerald-700 focus:text-emerald-700",
  },
  {
    status: "HIDDEN",
    label: "Ẩn bài đăng",
    Icon: EyeOff,
    className: "text-amber-700 focus:text-amber-700",
  },
];

type MyJobPostStatusMenuProps = {
  currentStatus?: string;
  isPending: boolean;
  onStatusChange: (status: EditableJobPostStatus) => void;
};

function MyJobPostStatusMenu({
  currentStatus,
  isPending,
  onStatusChange,
}: MyJobPostStatusMenuProps) {
  const normalizedCurrentStatus = currentStatus?.toUpperCase();

  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className="min-w-36 whitespace-nowrap">
        <Pencil className="size-4" /> Chỉnh sửa trạng thái
      </DropdownMenuSubTrigger>

      <DropdownMenuSubContent className="min-w-40">
        {JOB_POST_STATUS_OPTIONS.map(({ status, label, Icon, className }) => (
          <DropdownMenuItem
            key={status}
            className={className}
            disabled={isPending || normalizedCurrentStatus === status}
            onClick={() => onStatusChange(status)}
          >
            <Icon className="size-4" />
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

export default MyJobPostStatusMenu;
