import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  description: string;
  icon: LucideIcon;
  title: string;
};

const EmptyState = ({ description, icon: Icon, title }: EmptyStateProps) => (
  <div className="rounded-lg border bg-background p-10 text-center">
    <Icon className="mx-auto size-10 text-muted-foreground" />
    <h2 className="mt-4 text-xl font-semibold">{title}</h2>
    <p className="mt-2 text-sm text-muted-foreground">{description}</p>
  </div>
);

export default EmptyState;
