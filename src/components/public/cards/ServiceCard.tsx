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
    <Card className="group flex h-full flex-col justify-between overflow-hidden transition-all hover:shadow-lg">
      <CardContent className="flex h-full flex-col gap-5 p-7">
        {Icon && (
          <div className="flex size-10 items-center justify-center rounded-lg border bg-muted text-foreground">
            <Icon className="size-5" />
          </div>
        )}

        <div>
          <h3 className="mb-2 text-base font-bold text-foreground">{title}</h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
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
            className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-foreground transition-colors hover:text-primary"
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
