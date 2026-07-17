import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";

type ExpertCategoryCardProps = {
  title: string;
  description: string;
  icon?: LucideIcon;
  href?: string;
  action?: string;
};

function ExpertCategoryCard({ title, description, icon: Icon, href, action }: ExpertCategoryCardProps) {
  return (
    <Card className="group flex h-full flex-col justify-between overflow-hidden rounded-md border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-[0_18px_44px_rgb(15_23_42/0.1)]">
      <CardContent className="flex h-full flex-col gap-5 p-6">
        {Icon && (
          <div className="flex size-11 items-center justify-center rounded-md border border-primary/15 bg-primary/10 text-primary">
            <Icon className="size-5" />
          </div>
        )}
        <div className="flex-1">
          <h3 className="text-base font-black text-foreground">{title}</h3>
          <p className="mt-2 text-sm font-medium leading-6 text-muted-foreground">
            {description}
          </p>
        </div>
        {href && action && (
          <Link
            to={href}
            className="inline-flex items-center gap-2 text-sm font-extrabold text-primary"
          >
            {action}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </CardContent>
    </Card>
  );
}

export default ExpertCategoryCard;
