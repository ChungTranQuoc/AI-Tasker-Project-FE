import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import ExpertRatingStars from "@/components/ratings/ExpertRatingStars";
import { useClientRatingDetails } from "@/hooks/useClientRatingManagement";
import type { ClientOwnReview } from "@/types/clientRating.type";

const formatReviewDate = (value?: string | null) => {
  if (!value) return "Không có thông tin ngày";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Không có thông tin ngày";
  return new Intl.DateTimeFormat("vi-VN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

function ClientRatingDetailDialog({
  item,
  onOpenChange,
}: {
  item: ClientOwnReview | null;
  onOpenChange: (open: boolean) => void;
}) {
  const detailsQuery = useClientRatingDetails(item?.rating.ratingId);
  const rating = detailsQuery.data ?? item?.rating;

  return (
    <Dialog open={Boolean(item)} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-extrabold">
            Chi tiết đánh giá
          </DialogTitle>
          <DialogDescription className="line-clamp-2 pr-7">
            {item?.sourceTitle}
          </DialogDescription>
        </DialogHeader>

        {detailsQuery.isLoading ? (
          <div className="flex min-h-40 items-center justify-center">
            <Loader2 className="size-6 animate-spin text-primary" />
          </div>
        ) : detailsQuery.isError ? (
          <div className="py-8 text-center">
            <p className="font-bold text-foreground">Không thể tải đánh giá này</p>
            <Button
              type="button"
              variant="outline"
              className="mt-4"
              onClick={() => void detailsQuery.refetch()}
            >
              Thử lại
            </Button>
          </div>
        ) : rating ? (
          <div className="space-y-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ExpertRatingStars rating={rating.rating} showValue />
              <span className="text-xs text-muted-foreground">
                {formatReviewDate(rating.updateAt ?? rating.createAt)}
              </span>
            </div>

            <div className="rounded-md border border-border bg-muted/30 p-4">
              <p className="text-xs font-bold uppercase text-muted-foreground">
                Chuyên gia
              </p>
              <p className="mt-1 font-bold text-foreground">
                {rating.expertName || "Chuyên gia"}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase text-muted-foreground">
                Nội dung đánh giá của bạn
              </p>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-foreground">
                {rating.review?.trim() || "Không có nhận xét bằng văn bản."}
              </p>
            </div>
          </div>
        ) : null}

        <DialogFooter>
          <Button type="button" onClick={() => onOpenChange(false)}>
            Đóng
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default ClientRatingDetailDialog;
