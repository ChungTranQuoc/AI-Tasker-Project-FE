import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ROUTES } from "@/models/routePath";

const titleLines = ["Build AI", "Products With", "Trusted Experts"];

function HeroSection() {
  return (
    <section className="w-full px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16 xl:px-10 2xl:px-12">
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[0.4fr_0.6fr] xl:gap-14">
        <div className="flex w-full flex-col items-start text-left">
          <Badge variant="secondary" className="mb-5">
            AI Expert Marketplace
          </Badge>

          <h1 className="mb-6 text-3xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
            {titleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Hire verified AI experts, manage projects, and scale workflows on
            one modern platform.
          </p>

          <div className="flex w-full flex-wrap gap-4 sm:w-auto">
            <Button asChild size="lg" className="group h-12 px-6">
              <Link to={`${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`}>
                Start a Project
                <ArrowUpRight className="ml-1 size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-12 px-6">
              <Link to={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}>Create Account</Link>
            </Button>
          </div>
        </div>

        <Card
          aria-label="Hero media placeholder"
          className="aspect-[16/10] w-full overflow-hidden bg-muted/40 shadow-xl transition-all duration-300 hover:shadow-2xl"
        />
      </div>
    </section>
  );
}

export default HeroSection;
