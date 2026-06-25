import { Bot, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function AIServiceLoading() {
  return (
    <div className="flex min-h-64 items-center justify-center rounded-lg border bg-background">
      <Loader2 className="size-7 animate-spin text-muted-foreground" />
    </div>
  );
}

export function AIServiceError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="rounded-lg border bg-background p-10 text-center">
      <Bot className="mx-auto size-10 text-muted-foreground" />
      <h2 className="mt-4 text-xl font-semibold">Could not load AI services</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Please check your connection and try again.
      </p>
      <Button type="button" variant="outline" className="mt-5" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

export function AIServiceEmpty({
  scope = "marketplace",
}: {
  scope?: "marketplace" | "mine";
}) {
  const isMine = scope === "mine";

  return (
    <Card>
      <CardContent className="p-10 text-center">
        <Bot className="mx-auto size-10 text-muted-foreground" />
        <h2 className="mt-4 text-xl font-semibold">
          {isMine
            ? "You have not published any services"
            : "No AI services found"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {isMine
            ? "Create your first service to make it available in the marketplace."
            : "Try changing your search or filters."}
        </p>
      </CardContent>
    </Card>
  );
}
