// PublicHero dùng để hiển thị phần hero đầu trang public; chỉ trình bày nội dung, không có nút chức năng.
import { Badge } from "@/components/ui/badge";

type PublicHeroProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
};

function PublicHero({ eyebrow, title, highlight, description }: PublicHeroProps) {
  const parts = highlight ? title.split(highlight) : [title];

  return (
    <section className="w-full bg-background px-4 pt-14 pb-16 text-center sm:px-6 lg:px-8 lg:pt-16 lg:pb-20 xl:px-10 2xl:px-12">
      <div className="mx-auto max-w-5xl">
        <Badge variant="secondary" className="mb-5 rounded-full px-4 py-1 text-foreground">
          {eyebrow}
        </Badge>
        <h1 className="text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          {highlight && parts.length > 1 ? (
            <>
              {parts[0]}
              <span className="text-foreground">{highlight}</span>
              {parts.slice(1).join(highlight)}
            </>
          ) : (
            title
          )}
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </section>
  );
}

export default PublicHero;
