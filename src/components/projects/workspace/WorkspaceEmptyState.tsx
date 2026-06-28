import type { LucideIcon } from "lucide-react";

export const EmptyInline = ({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) => (
  <div className="rounded-lg border border-dashed p-5 text-center">
    <Icon className="mx-auto size-6 text-muted-foreground" />
    <p className="mt-3 font-semibold">{title}</p>
    <p className="mt-1 text-sm leading-5 text-muted-foreground">
      {description}
    </p>
  </div>
);
