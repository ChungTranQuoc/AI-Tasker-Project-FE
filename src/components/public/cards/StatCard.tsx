import { Card, CardContent } from "@/components/ui/card";

type StatCardProps = {
  value: string;
  label: string;
};

function StatCard({ value, label }: StatCardProps) {
  return (
    <Card className="rounded-md border-border bg-card shadow-sm">
      <CardContent className="p-6 text-center">
        <p className="text-4xl font-black tracking-tight text-foreground">{value}</p>
        <p className="mt-2 text-sm font-bold text-muted-foreground">{label}</p>
      </CardContent>
    </Card>
  );
}

export default StatCard;
