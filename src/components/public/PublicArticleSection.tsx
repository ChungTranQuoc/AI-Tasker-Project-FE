// PublicArticleSection dung de tach khu anh/sidebar va khu noi dung bai viet thanh cac section rieng.
import InfoCard from "@/components/public/InfoCard";
import ListPanel from "@/components/public/ListPanel";
import MediaPanel from "@/components/public/MediaPanel";
import type { ArticleData, ListPanelData } from "@/data/public/types";

type PublicArticleSectionProps = {
  sidebar: ListPanelData[];
  article: ArticleData;
};

function PublicArticleSection({ sidebar, article }: PublicArticleSectionProps) {
  return (
    <>
      <section className="w-full bg-muted/40 px-4 py-14 sm:px-6 lg:px-8 lg:py-16 xl:px-10 2xl:px-12">
        <div className="mx-auto grid max-w-6xl gap-7 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-stretch">
          <div className="min-w-0 lg:h-full">
            <MediaPanel
              label={article.imageLabel}
              title={article.imageTitle}
              image={article.image}
            />
          </div>

          <aside className="grid content-stretch gap-5 lg:h-full">
            {sidebar.map((panel) => (
              <ListPanel key={panel.title} {...panel} />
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
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
            {article.callouts.map((card) => (
              <InfoCard key={card.title} {...card} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}

export default PublicArticleSection;
