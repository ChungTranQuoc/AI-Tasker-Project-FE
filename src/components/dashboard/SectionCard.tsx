import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type SectionCardProps = {
  title: string;
  actionText?: string;
  children: ReactNode;
};

function SectionCard({ title, actionText, children }: SectionCardProps) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between border-b">
        <CardTitle className="text-xl">{title}</CardTitle>

        {actionText && (
          <Button type="button" variant="ghost" size="sm">
            {actionText}
          </Button>
        )}
      </CardHeader>

      <CardContent className="p-6">{children}</CardContent>
    </Card>
  );
}

export default SectionCard;
