type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div data-public-section-header className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow && (
        <p data-public-section-eyebrow className="mb-3 inline-flex rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-black leading-tight tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {description && (
        <p data-public-section-description className="mt-4 text-base font-medium leading-7 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;
