import { ArrowUpRight } from "lucide-react";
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
    <section data-public-surface="fixed" className="w-full bg-card px-4 py-16 sm:px-6 lg:px-8 xl:px-10 2xl:px-12">
      <Card className="overflow-hidden rounded-md border-0 bg-[#070A12] text-white shadow-[0_24px_70px_rgb(15_23_42/0.22)]">
        <CardContent className="flex flex-col items-start justify-between gap-6 bg-[linear-gradient(135deg,rgb(255_138_0/0.16),transparent_42%),linear-gradient(135deg,#070A12,#0B1F45)] p-8 md:flex-row md:items-center lg:p-10">
          <div>
            <h2 className="max-w-3xl text-3xl font-black tracking-tight md:text-4xl">
              {title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm font-medium leading-6 text-white/70">
              {description}
            </p>
          </div>
          <Button
            asChild
            className="h-12 shrink-0 rounded-full bg-[#FF8A00] px-6 font-extrabold text-white hover:bg-[#F97316]"
          >
            <Link to={actionHref}>
              {actionLabel}
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}

export default CTASection;
