import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type CTASectionProps = {
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
};

function CTASection({ title, description, actionLabel, actionHref }: CTASectionProps) {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <Card className="bg-primary text-primary-foreground">
        <CardContent className="flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-primary-foreground/80">
              {description}
            </p>
          </div>
          <Button asChild variant="secondary" className="shrink-0">
            <Link to={actionHref}>{actionLabel}</Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}

export default CTASection;
