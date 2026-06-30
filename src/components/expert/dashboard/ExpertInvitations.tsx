import { FileText } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { normalizeTimelineLabel } from "@/utils/timeline";

const invitations = [
  {
    title: "LLM Fine-tuning for Fintech",
    budget: "4.500.000 VND Budget",
    timeline: "2 weeks",
  },
  {
    title: "Predictive Supply Chain Model",
    budget: "8.200.000 VND Budget",
    timeline: "1 month",
  },
];

function ExpertInvitations() {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-xl">Active Invitations</CardTitle>
        <Badge variant="secondary">{invitations.length} new</Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        {invitations.map((item) => (
          <div key={item.title} className="rounded-lg border p-4">
            <div className="flex gap-4">
              <div className="flex size-10 items-center justify-center rounded-md bg-muted">
                <FileText className="size-5 text-foreground" />
              </div>

              <div>
                <h3 className="font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.budget} - {normalizeTimelineLabel(item.timeline)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <Button type="button" className="flex-1">
                Accept
              </Button>

              <Button type="button" variant="outline" className="flex-1">
                Decline
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default ExpertInvitations;
