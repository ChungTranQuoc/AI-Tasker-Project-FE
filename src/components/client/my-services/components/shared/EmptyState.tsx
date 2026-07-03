import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  description: string;
  icon: LucideIcon;
  title: string;
};

const EmptyState = ({ description, icon: Icon, title }: EmptyStateProps) => (
  <div className="rounded-md border border-dashed border-border bg-card p-10 text-center">
    <Icon className="mx-auto size-10 text-muted-foreground" />
    <h2 className="mt-4 text-xl font-extrabold text-foreground">{title}</h2>
    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
      {description}
    </p>
  </div>
);

export default EmptyState;
