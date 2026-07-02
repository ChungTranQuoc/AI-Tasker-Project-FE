import { FileText, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";

export function MyJobPostsLoading() {
  return (
    <div className="flex min-h-64 items-center justify-center rounded-lg border bg-background">
      <Loader2 className="size-7 animate-spin text-muted-foreground" />
    </div>
  );
}

type MyJobPostsErrorProps = {
  onRetry: () => void;
};

export function MyJobPostsError({ onRetry }: MyJobPostsErrorProps) {
  // Component hiển thị khi có lỗi xảy ra lúc tải job posts.
  // Component nhận prop onRetry để gọi lại API khi người dùng nhấn "Try again".
  return (
    <div className="rounded-lg border bg-background p-10 text-center">
      <FileText className="mx-auto size-10 text-muted-foreground" />
      <h2 className="mt-4 text-xl font-semibold text-foreground">
        Could not load job posts
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Please check your connection and try again.
      </p>
      <Button type="button" variant="outline" className="mt-5" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

export function MyJobPostsEmpty() {
  return (
    <div className="rounded-lg border bg-background p-10 text-center">
      <FileText className="mx-auto size-10 text-muted-foreground" />
      <h2 className="mt-4 text-xl font-semibold text-foreground">
        No job posts found
      </h2>
    </div>
  );
}
