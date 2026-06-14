// AboutArticleSection dung layout rieng cho trang About: anh/sidebar, noi dung va the doi tuong duoc tach thanh cac section rieng.
import InfoCard from "@/components/public/InfoCard";
import { Card, CardContent } from "@/components/ui/card";
import { aboutPage } from "@/data/public/about";

type CompactPanelProps = {
  title: string;
  items: string[];
};

function CompactPanel({ title, items }: CompactPanelProps) {
  return (
    <Card className="border border-border bg-card shadow-sm">
      <CardContent className="p-5">
        <h3 className="text-base font-bold text-foreground">{title}</h3>
        <div className="mt-4 grid gap-2.5">
          {items.map((item) => (
            <div
              key={item}
              className="border-b border-border pb-2.5 text-sm leading-snug text-muted-foreground last:border-0 last:pb-0"
            >
              {item}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function AboutArticleSection() {
  const { sidebar, article } = aboutPage;

  return (
    <>
      <section className="w-full bg-muted/40 px-4 py-14 sm:px-6 lg:px-8 lg:py-16 xl:px-10 2xl:px-12">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-start">
          <Card className="overflow-hidden border border-foreground/60 shadow-lg">
            <CardContent className="p-0">
              <div className="relative h-[300px] overflow-hidden bg-muted sm:h-[340px] lg:h-[356px]">
                {article.image ? (
                  <img
                    src={article.image}
                    alt={article.imageTitle ?? article.imageLabel ?? "About AITasker"}
                    className="h-full w-full object-cover"
                  />
                ) : null}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-background/90 p-4 shadow-md backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {article.imageLabel}
                  </p>
                  <h3 className="mt-1 text-xl font-bold leading-tight text-foreground sm:text-2xl">
                    {article.imageTitle}
                  </h3>
                </div>
              </div>
            </CardContent>
          </Card>

          <aside className="grid gap-4">
            {sidebar.map((panel) => (
              <CompactPanel key={panel.title} title={panel.title} items={panel.items} />
            ))}
          </aside>
        </div>
      </section>

      <section className="w-full bg-background px-4 py-14 sm:px-6 lg:px-8 lg:py-16 xl:px-10 2xl:px-12">
        <article className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            {article.title}
          </h2>

          <div className="mx-auto mt-6 grid max-w-3xl gap-5 text-base leading-relaxed text-muted-foreground">
            {article.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>
      </section>

      {article.callouts?.length ? (
        <section className="w-full bg-muted/40 px-4 py-14 sm:px-6 lg:px-8 lg:py-16 xl:px-10 2xl:px-12">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="text-4xl font-bold text-foreground">Who AITasker Supports</h2>
            <p className="mt-4 text-base text-muted-foreground">
              Two sides of the same AI project workflow.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {article.callouts.map((card) => (
              <InfoCard key={card.title} {...card} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

export default AboutArticleSection;
