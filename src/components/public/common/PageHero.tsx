import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type HeroAction = {
  label: string;
  href: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  imageUrl?: string;
  imageAlt?: string;
  children?: ReactNode;
};

function PageHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  imageUrl,
  imageAlt,
  children,
}: PageHeroProps) {
  return (
    <section className="w-full px-4 pb-14 pt-12 sm:px-6 lg:px-8 lg:pb-20 lg:pt-16 xl:px-10 2xl:px-12">
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[0.42fr_0.58fr] xl:gap-14">
        <div className="flex w-full flex-col items-start text-left">
          <Badge variant="secondary" className="mb-5">
            {eyebrow}
          </Badge>
          <h1 className="mb-6 text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {description}
          </p>
          {(primaryAction || secondaryAction) && (
            <div className="hidden">
              {primaryAction && (
                <Button asChild size="lg" className="h-12 px-6">
                  <Link to={primaryAction.href}>{primaryAction.label}</Link>
                </Button>
              )}
              {secondaryAction && (
                <Button asChild variant="outline" size="lg" className="h-12 px-6">
                  <Link to={secondaryAction.href}>{secondaryAction.label}</Link>
                </Button>
              )}
            </div>
          )}
        </div>

        <div className="h-[300px] w-full self-center overflow-hidden rounded-2xl border bg-muted/40 shadow-xl sm:h-[360px] lg:h-[420px] xl:h-[460px]">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={imageAlt || title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full p-6">{children}</div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PageHero;

