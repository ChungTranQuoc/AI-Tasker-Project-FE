import { Loader2, MessageSquareText } from "lucide-react";
import { useMemo, useState } from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useExpertRatings } from "@/hooks/useExpertRatings";

import ExpertRatingStars from "./ExpertRatingStars";

type ExpertReviewsPanelProps = {
  expertProfileId: number;
  expertServiceId: number;
  open: boolean;
  serviceName: string;
  onOpenChange: (open: boolean) => void;
};

function getInitials(name?: string | null) {
  const words = name?.trim().split(/\s+/).filter(Boolean) ?? [];
  return (
    words
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "KH"
  );
}

function formatDate(value?: string | null) {
  if (!value) return "Gần đây";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Gần đây";

  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function ExpertReviewsPanel({
  expertProfileId,
  expertServiceId,
  open,
  serviceName,
  onOpenChange,
}: ExpertReviewsPanelProps) {
  const [selectedRating, setSelectedRating] = useState<number | undefined>();
  const ratingsQuery = useExpertRatings({
    expertProfileId,
    expertServiceId,
    enabled: open,
    rating: selectedRating,
  });
  const ratings = useMemo(
    () => ratingsQuery.data?.pages.flatMap((page) => page.content) ?? [],
    [ratingsQuery.data],
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-2xl">
        <DialogHeader className="pr-8">
          <DialogTitle className="text-lg font-extrabold">
            Đánh giá dịch vụ AI
          </DialogTitle>
          <DialogDescription className="truncate">
            {serviceName}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3 border-y border-border py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-muted-foreground">
            Phản hồi từ khách hàng đã mua dịch vụ này
          </p>
          <Select
            value={selectedRating ? String(selectedRating) : "all"}
            onValueChange={(value) =>
              setSelectedRating(value === "all" ? undefined : Number(value))
            }
          >
            <SelectTrigger className="w-full bg-background sm:w-40">
              <SelectValue placeholder="Tất cả mức đánh giá" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả mức đánh giá</SelectItem>
              {[5, 4, 3, 2, 1].map((rating) => (
                <SelectItem key={rating} value={String(rating)}>
                  {rating} sao
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="min-h-52 overflow-y-auto pr-1">
          {ratingsQuery.isLoading ? (
            <div className="flex min-h-52 items-center justify-center">
              <Loader2 className="size-6 animate-spin text-primary" />
            </div>
          ) : ratingsQuery.isError ? (
            <div className="py-12 text-center">
              <MessageSquareText className="mx-auto size-9 text-muted-foreground" />
              <p className="mt-3 font-extrabold">Không thể tải đánh giá</p>
              <Button
                type="button"
                variant="outline"
                className="mt-4"
                onClick={() => void ratingsQuery.refetch()}
              >
                Thử lại
              </Button>
            </div>
          ) : ratings.length === 0 ? (
            <div className="py-12 text-center">
              <MessageSquareText className="mx-auto size-9 text-muted-foreground" />
              <p className="mt-3 font-extrabold">Không tìm thấy đánh giá</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Không có đánh giá phù hợp với bộ lọc đã chọn.
              </p>
            </div>
          ) : (
            <div className="space-y-3 py-1">
              {ratings.map((rating) => {
                const clientName =
                  rating.clientName?.trim() || "Khách hàng đã xác minh";

                return (
                  <Card
                    key={rating.ratingId}
                    className="rounded-md border-border p-4 shadow-none"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <Avatar className="size-10 shrink-0">
                        <AvatarImage
                          src={rating.clientAvatarUrl ?? ""}
                          alt={`Ảnh đại diện của ${clientName}`}
                        />
                        <AvatarFallback className="font-bold">
                          {getInitials(clientName)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-extrabold">
                              {clientName}
                            </p>
                            <ExpertRatingStars
                              rating={rating.rating}
                              className="mt-1"
                            />
                          </div>
                          <time className="shrink-0 text-xs text-muted-foreground">
                            {formatDate(rating.createAt)}
                          </time>
                        </div>

                        <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-foreground/85">
                          {rating.review?.trim() || (
                            <span className="italic text-muted-foreground">
                              Không có nhận xét bằng văn bản.
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}

              {ratingsQuery.hasNextPage ? (
                <div className="pt-2 text-center">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={ratingsQuery.isFetchingNextPage}
                    onClick={() => void ratingsQuery.fetchNextPage()}
                  >
                    {ratingsQuery.isFetchingNextPage ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : null}
                    Tải thêm đánh giá
                  </Button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ExpertReviewsPanel;
