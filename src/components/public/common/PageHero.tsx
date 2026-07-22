import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type HeroAction = {
  label: string;
  href: string;
};

type HeroStat = {
  value: string;
  label: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  imageUrl?: string;
  imageAlt?: string;
  stats?: HeroStat[];
  previewTitle?: string;
  previewItems?: string[];
  children?: ReactNode;
};

const defaultStats: HeroStat[] = [
  { value: "3+", label: "Phương án để so sánh" },
  { value: "Ký quỹ", label: "Sẵn sàng theo cột mốc" },
  { value: "AI", label: "Bàn giao đúng trọng tâm" },
];

function PageHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  imageUrl,
  imageAlt,
  stats = defaultStats,
  previewTitle = "Xem trước dự án",
  previewItems = [
    "Phạm vi rõ ràng",
    "Kế hoạch của chuyên gia",
    "Theo dõi cột mốc",
    "Bàn giao cuối",
  ],
  children,
}: PageHeroProps) {
  return (
    <section data-public-surface="fixed" className="relative isolate w-full overflow-hidden bg-[#070A12] px-4 py-14 text-white sm:px-6 lg:px-8 lg:py-20 xl:px-10 2xl:px-12">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgb(255_157_18/0.18),transparent_32%),linear-gradient(135deg,#070A12_0%,#0B1220_46%,#081F45_100%)]" />
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[0.46fr_0.54fr] xl:gap-14">
        <div className="flex w-full flex-col items-start text-left">
          <Badge
            variant="outline"
            className="mb-5 rounded-full border-white/20 bg-white/[0.08] px-3 py-1.5 font-bold text-white"
          >
            <Sparkles className="size-3.5 text-[#FF9D12]" />
            {eyebrow}
          </Badge>

          <h1 className="max-w-4xl text-4xl font-black leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            {description}
          </p>

          {(primaryAction || secondaryAction) && (
            <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              {primaryAction && (
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-[#FF8A00] px-6 font-extrabold text-white shadow-[0_18px_36px_rgb(255_138_0/0.25)] hover:bg-[#F97316]"
                >
                  <Link to={primaryAction.href}>
                    {primaryAction.label}
                    <ArrowUpRight className="size-4" />
                  </Link>
                </Button>
              )}
              {secondaryAction && (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-white/20 bg-white/10 px-6 font-bold text-white hover:bg-white hover:text-[#070A12]"
                >
                  <Link to={secondaryAction.href}>{secondaryAction.label}</Link>
                </Button>
              )}
            </div>
          )}

          <div className="mt-9 grid w-full grid-cols-3 divide-x divide-white/10 rounded-md border border-white/10 bg-white/[0.08]">
            {stats.map((stat) => (
              <div key={`${stat.value}-${stat.label}`} className="min-w-0 p-4">
                <p className="truncate text-lg font-black text-white sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold leading-5 text-white/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full">
          <div className="relative overflow-hidden rounded-md border border-white/15 bg-white/10 p-3 shadow-[0_28px_80px_rgb(0_0_0/0.35)] backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/10 px-2 pb-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                <span className="size-2.5 rounded-full bg-[#FFBD2E]" />
                <span className="size-2.5 rounded-full bg-[#28C840]" />
              </div>
              <span className="text-xs font-bold text-white/60">aitasker.co</span>
            </div>

            <div className="grid gap-3 pt-3 md:grid-cols-[1fr_220px]">
              <div className="min-h-[260px] overflow-hidden rounded-md bg-white">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={imageAlt || title}
                    className="h-full min-h-[260px] w-full object-cover"
                  />
                ) : (
                  <div className="h-full p-5">{children}</div>
                )}
              </div>

              <div className="space-y-3 rounded-md border border-white/10 bg-[#0B1220] p-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFB454]">
                    Quy trình trực tiếp
                  </p>
                  <h3 className="mt-2 text-lg font-black text-white">
                    {previewTitle}
                  </h3>
                </div>

                <div className="space-y-2">
                  {previewItems.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.08] px-3 py-2 text-sm font-semibold text-white/80"
                    >
                      <CheckCircle2 className="size-4 shrink-0 text-[#22C55E]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PageHero;
