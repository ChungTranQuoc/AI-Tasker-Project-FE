import { Card, CardContent } from "@/components/ui/card";
import { homeFeatures } from "@/data/home";

function FeatureCardsSection() {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {homeFeatures.map((feature) => {
          const Icon = feature.icon;

          return (
            <Card
              key={feature.title}
              className="flex flex-col justify-between overflow-hidden transition-all hover:shadow-lg"
            >
              <CardContent className="flex flex-col gap-5 p-7">
                <div className="flex size-10 items-center justify-center rounded-lg border bg-muted text-foreground">
                  <Icon className="size-5" />
                </div>

                <div>
                  <h4 className="mb-2 text-base font-bold text-foreground">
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
