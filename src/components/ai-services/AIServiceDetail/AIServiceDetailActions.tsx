import { useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatServiceFee } from "@/lib/aiServiceFormat";
import type { AIService } from "@/types/aiService.type";

type AIServiceDetailActionsProps = {
  service: AIService;
  isExpert: boolean;
  onBuy?: () => void;
};

function ExpertNotice() {
  return (
    <Card>
      <CardContent className="p-5 text-sm text-muted-foreground">
        <p>You are viewing this AI service as an expert.</p>
        <p className="mt-2">You can review the public information here. Buying is not available for expert accounts.</p>
      </CardContent>
    </Card>
  );
}

function ClientBuyPanel({ service, isSubmitting, onSubmit }: { service: AIService; isSubmitting: boolean; onSubmit: () => void }) {
  const summary = useMemo(() => {
    const skills = service.skills ?? [];
    return [service.serviceName, service.category?.categoryName, ...skills.map((item) => item.skillName)]
      .filter(Boolean)
      .join(" • ");
  }, [service]);

  return (
    <Card className="border-emerald-600/40">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold text-zinc-950">Ready to buy this service?</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">{summary}</p>
        <div className="rounded-lg border bg-white p-3 text-sm">
          <p className="font-semibold text-zinc-900">Price: {formatServiceFee(service.serviceFee, service.currency)}</p>
        </div>
        <div className="rounded-lg border bg-muted/40 p-3 text-xs text-muted-foreground">
          This will create your purchase request for this AI service.
        </div>
        <Button type="button" onClick={onSubmit} disabled={isSubmitting} className="w-full bg-emerald-950 text-white hover:bg-emerald-900">
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" />
              Processing...
            </span>
          ) : (
            "Buy Service"
          )}
        </Button>
      </CardContent>
    </Card>
  );
}

function AIServiceDetailActions({ service, isExpert, onBuy }: AIServiceDetailActionsProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBuy = async () => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 600));
      toast.success("Purchase request created. Payment flow will be added soon.");
      onBuy?.();
    } catch (error) {
      toast.error("Purchase request failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isExpert) {
    return <ExpertNotice />;
  }

  return <ClientBuyPanel service={service} isSubmitting={isSubmitting} onSubmit={handleBuy} />;
}

export default AIServiceDetailActions;
