// ListPanel dùng d? hi?n th? các box thông tin ph? ? c?t sidebar c?a trang public.
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ListPanelProps = {
  title: string;
  items: string[];
  dark?: boolean;
};

function ListPanel({ title, items, dark = false }: ListPanelProps) {
  return (
    <Card
      className={cn(
        "border shadow-sm",
        dark ? "border-foreground bg-foreground text-background" : "border-border bg-card",
      )}
    >
      <CardContent className="p-5">
        <h3 className={cn("text-base font-bold", dark ? "text-background" : "text-foreground")}>
          {title}
        </h3>
        <div className="mt-4 grid gap-3">
          {items.map((item) => (
            <div
              key={item}
              className={cn(
                "border-b pb-3 text-sm leading-relaxed last:border-0 last:pb-0",
                dark ? "border-background/15 text-background/70" : "border-border text-muted-foreground",
              )}
            >
              {item}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default ListPanel;

