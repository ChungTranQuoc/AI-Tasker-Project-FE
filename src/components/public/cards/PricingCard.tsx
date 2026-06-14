import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type PricingCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  actionHref: string;
};

function PricingCard({ name, price, description, features, actionHref }: PricingCardProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <p className="text-sm text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold text-foreground">{price}</p>
        <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <Button asChild className="mt-6 w-full">
          <Link to={actionHref}>Choose Plan</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

export default PricingCard;
