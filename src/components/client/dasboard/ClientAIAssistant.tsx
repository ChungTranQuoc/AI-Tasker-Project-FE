import { Bot } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function ClientAIAssistant() {
  return (
    <Card className="bg-primary text-primary-foreground">
      <CardHeader className="flex-row items-center gap-3">
        <Bot className="size-5" />
        <CardTitle className="text-xl">AI Assistant</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-primary-foreground/80">
          Clarify requirements, find suitable experts, and improve your project
          brief.
        </p>

        <Button type="button" variant="secondary" className="mt-5">
          Start Assistant
        </Button>
      </CardContent>
    </Card>
  );
}

export default ClientAIAssistant;
