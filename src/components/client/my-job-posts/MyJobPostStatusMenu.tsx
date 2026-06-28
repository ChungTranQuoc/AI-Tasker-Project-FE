import { EyeOff, Pencil } from "lucide-react";

import {
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

type MyJobPostStatusMenuProps = {
  isPending: boolean;
  onHideJobPost: () => void;
};

function MyJobPostStatusMenu({
  isPending,
  onHideJobPost,
}: MyJobPostStatusMenuProps) {
  return (
    <DropdownMenuSub>
      <DropdownMenuSubTrigger className="min-w-36 whitespace-nowrap">
        <Pencil className="size-4" /> Edit status
      </DropdownMenuSubTrigger>

      <DropdownMenuSubContent className="min-w-40">
        <DropdownMenuItem
          className="whitespace-nowrap text-amber-700 focus:text-amber-700"
          disabled={isPending}
          onClick={onHideJobPost}
        >
          <EyeOff className="size-4" />
          {isPending ? "Hiding..." : "Hide job post"}
        </DropdownMenuItem>
      </DropdownMenuSubContent>
    </DropdownMenuSub>
  );
}

export default MyJobPostStatusMenu;
