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
      <h2 className="mt-4 text-xl font-semibold">Không thể tải dịch vụ AI</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Vui lòng kiểm tra kết nối và thử lại.
      </p>
      <Button type="button" variant="outline" className="mt-5" onClick={onRetry}>
        Thử lại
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
            ? "Bạn chưa đăng dịch vụ nào"
            : "Không tìm thấy dịch vụ AI"}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {isMine
            ? "Tạo dịch vụ đầu tiên để hiển thị trên chợ dịch vụ."
            : "Hãy thử thay đổi nội dung tìm kiếm hoặc bộ lọc."}
        </p>
      </CardContent>
    </Card>
  );
}
