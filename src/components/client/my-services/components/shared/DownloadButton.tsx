import { ExternalLink, type LucideIcon } from "lucide-react";

import { getFileUrl } from "@/components/projects/workspace/workspaceHelpers";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DownloadButtonProps = {
  href?: string | null;
  icon: LucideIcon;
  label: string;
  className?: string;
};

const DownloadButton = ({
  href,
  icon: Icon,
  label,
  className,
}: DownloadButtonProps) => {
  const downloadHref = getFileUrl(href);

  if (downloadHref) {
    return (
      <Button
        type="button"
        variant="outline"
        className={cn("min-w-0 justify-start", className)}
        asChild
      >
        <a href={downloadHref} target="_blank" rel="noreferrer" title={label}>
          <Icon className="size-4" />
          <span className="truncate">{label}</span>
          <ExternalLink className="size-3" />
        </a>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      className={cn("min-w-0 justify-start", className)}
      disabled
    >
      <Icon className="size-4" />
      <span className="truncate">{label}</span>
    </Button>
  );
};

export default DownloadButton;
