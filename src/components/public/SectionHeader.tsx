// SectionHeader dùng để hiển thị tiêu đề của từng section public.
type SectionHeaderProps = {
  title: string;
  description?: string;
};

function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-3xl">
      <h2 className="text-3xl font-bold leading-tight text-foreground sm:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p> : null}
    </div>
  );
}

export default SectionHeader;
