import { Card, CardContent } from "@/components/ui/card";

function ExpertNotice() {
  return (
    <Card>
      <CardContent className="p-5 text-sm text-muted-foreground">
        <p>You are viewing this AI service as an expert.</p>
        <p className="mt-2">
          You can review the public information here. Buying is not available
          for expert accounts.
        </p>
      </CardContent>
    </Card>
  );
}

export default ExpertNotice;
