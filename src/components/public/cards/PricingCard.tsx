import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type PricingCardProps = {
  name: string;
  description: string;
  highlights: string[];
};

function PricingCard({ name, description, highlights }: PricingCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 text-sm text-muted-foreground">
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export default PricingCard;
