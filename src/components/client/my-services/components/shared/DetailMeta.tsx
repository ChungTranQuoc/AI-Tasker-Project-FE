type DetailMetaProps = {
  label: string;
  value?: string | number | null;
};

const DetailMeta = ({ label, value }: DetailMetaProps) => (
  <div className="rounded-lg border bg-background p-3">
    <p className="text-xs font-semibold uppercase text-muted-foreground">
      {label}
    </p>
    <p className="mt-1 truncate text-sm font-semibold text-foreground">
      {value || "Không có"}
    </p>
  </div>
);

export default DetailMeta;
