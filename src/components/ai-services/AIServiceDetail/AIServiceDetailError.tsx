import { Button } from "@/components/ui/button";

type AIServiceDetailErrorProps = {
  onRetry: () => void;
};

function AIServiceDetailError({ onRetry }: AIServiceDetailErrorProps) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16 text-center">
      <p className="text-lg font-semibold text-foreground">Could not load AI service</p>
      <p className="mt-2 text-sm text-muted-foreground">This service may be unavailable or no longer published.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button type="button" variant="outline" onClick={onRetry}>
          Try again
        </Button>
        <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary-dark" onClick={() => window.history.back()}>
          Go back
        </Button>
      </div>
    </div>
  );
}

export default AIServiceDetailError;
