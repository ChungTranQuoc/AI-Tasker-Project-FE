import { Card, CardContent } from "@/components/ui/card";
import { homeFeatures } from "@/data/home";

function FeatureCardsSection() {
  return (
    <section className="w-full px-4 py-14 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {homeFeatures.map((feature) => {
          const Icon = feature.icon;

          return (
            <Card
              key={feature.title}
              className="flex flex-col justify-between overflow-hidden border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_18px_44px_rgb(7_26_61/0.1)]"
            >
              <CardContent className="flex flex-col gap-5 p-6">
                <div className="flex size-10 items-center justify-center rounded-md border border-cyan-200 bg-cyan-50 text-primary">
                  <Icon className="size-5" />
                </div>

                <div>
                  <h4 className="mb-2 text-base font-extrabold text-foreground">
                    {feature.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export default FeatureCardsSection;
