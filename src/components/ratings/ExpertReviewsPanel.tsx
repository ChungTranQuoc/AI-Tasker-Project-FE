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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useExpertRatings } from "@/hooks/useExpertRatings";

import ExpertRatingStars from "./ExpertRatingStars";

function getInitials(name?: string | null) {
  const words = name?.trim().split(/\s+/).filter(Boolean) ?? [];
  return (
    words
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "CL"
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

function ExpertReviewsPanel({ expertProfileId }: { expertProfileId: number }) {
  const [selectedRating, setSelectedRating] = useState<number | undefined>();
  const ratingsQuery = useExpertRatings({
    expertProfileId,
    rating: selectedRating,
  });
  const ratings = useMemo(
    () => ratingsQuery.data?.pages.flatMap((page) => page.content) ?? [],
    [ratingsQuery.data],
  );

  return (
    <section aria-labelledby="expert-reviews-title">
      <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="expert-reviews-title" className="text-xl font-extrabold">
            Đánh giá từ khách hàng
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Phản hồi công khai dành cho chuyên gia này.
          </p>
        </div>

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
            Đánh giá từ khách hàng sẽ xuất hiện tại đây.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {ratings.map((rating) => {
            const clientName = rating.clientName?.trim() || "Khách hàng đã xác minh";

            return (
              <Card
                key={rating.ratingId}
                className="rounded-md border-border p-4 shadow-none"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <Avatar className="size-10">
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

                    {rating.review?.trim() ? (
                      <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-foreground/85">
                        {rating.review}
                      </p>
                    ) : null}

                    {rating.expertServiceName || rating.projectTitle ? (
                      <p className="mt-3 truncate border-t border-border pt-3 text-xs font-semibold text-muted-foreground">
                        {rating.expertServiceName || rating.projectTitle}
                      </p>
                    ) : null}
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
    </section>
  );
}

export default ExpertReviewsPanel;
