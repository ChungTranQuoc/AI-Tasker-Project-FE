import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

import TagBadge from "@/components/public/common/TagBadge";
import { Card, CardContent } from "@/components/ui/card";

type ServiceCardProps = {
  title: string;
  description: string;
  tags: string[];
  icon?: LucideIcon;
  href?: string;
  action?: string;
};

function ServiceCard({ title, description, tags, icon: Icon, href, action }: ServiceCardProps) {
  return (
    <Card className="group flex h-full flex-col justify-between overflow-hidden rounded-md border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-[#FF8A00]/35 hover:shadow-[0_20px_48px_rgb(15_23_42/0.12)]">
      <CardContent className="flex h-full flex-col gap-5 p-6">
        <div className="flex items-start justify-between gap-3">
          {Icon && (
            <div className="flex size-11 shrink-0 items-center justify-center rounded-md border border-[#FF8A00]/20 bg-[#FFF7ED] text-[#EA580C]">
              <Icon className="size-5" />
            </div>
          )}
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
            Expert-ready
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-base font-black tracking-tight text-foreground">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <TagBadge key={tag} label={tag} />
          ))}
        </div>

        {href && action && (
          <Link
            to={href}
            className="inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-extrabold text-primary"
          >
            {action}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </CardContent>
    </Card>
  );
}

export default ServiceCard;
