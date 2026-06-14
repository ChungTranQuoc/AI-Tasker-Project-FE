import { Badge } from "@/components/ui/badge";

type TagBadgeProps = {
  label: string;
};

function TagBadge({ label }: TagBadgeProps) {
  return <Badge variant="secondary">{label}</Badge>;
}

export default TagBadge;
