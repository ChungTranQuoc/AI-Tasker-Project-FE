import { Button } from "@/components/ui/button";

type AIServiceDetailErrorProps = {
  onRetry: () => void;
};

function AIServiceDetailError({ onRetry }: AIServiceDetailErrorProps) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-16 text-center">
      <p className="text-lg font-semibold text-foreground">Không thể tải dịch vụ AI</p>
      <p className="mt-2 text-sm text-muted-foreground">Dịch vụ này có thể không khả dụng hoặc không còn được công khai.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button type="button" variant="outline" onClick={onRetry}>
          Thử lại
        </Button>
        <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary-dark" onClick={() => window.history.back()}>
          Quay lại
        </Button>
      </div>
    </div>
  );
}

export default AIServiceDetailError;
