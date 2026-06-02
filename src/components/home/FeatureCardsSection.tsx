import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { homeFeatures } from "@/components/home/data/homeFeature";

function FeatureCardsSection() {
  return (
    <>
      {
        <section className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {homeFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <Card
                  key={feature.title}
                  className="group border border-zinc-150 bg-zinc-50/40 hover:bg-white hover:border-zinc-300 hover:shadow-lg transition-all duration-300 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <CardContent className="p-7 flex flex-col gap-5">
                    <div className="h-10 w-10 bg-zinc-100 rounded-lg flex items-center justify-center text-zinc-800 border border-zinc-200/50">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div>
                      <h4 className="font-bold text-base text-zinc-950 mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-sm text-zinc-500 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    <Link
                      to={feature.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 group-hover:text-emerald-700 transition-colors pt-2"
                    >
                      {feature.action}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      }
    </>
  );
}

export default FeatureCardsSection;
