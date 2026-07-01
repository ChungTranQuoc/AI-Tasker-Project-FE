import { Button } from "@/components/ui/button";

function AIServiceDetailEmpty() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16 text-center">
      <p className="text-lg font-semibold text-foreground">Service not found</p>
      <p className="mt-2 text-sm text-muted-foreground">The AI service you are looking for does not exist or is not public.</p>
      <Button type="button" className="mt-6 bg-primary text-primary-foreground hover:bg-primary-dark" onClick={() => window.history.back()}>
        Back to marketplace
      </Button>
    </div>
  );
}

export default AIServiceDetailEmpty;
