import {
  Bot,
  Eye,
  FolderCheck,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import { AIServiceLoading } from "@/components/ai-services/AIServiceStates";
import ConfirmActionDialog from "@/components/common/ConfirmActionDialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ClientRatingDetailDialog from "@/components/ratings/ClientRatingDetailDialog";
import ClientRatingEditDialog from "@/components/ratings/ClientRatingEditDialog";
import ExpertRatingStars from "@/components/ratings/ExpertRatingStars";
import { useDeleteClientRating } from "@/hooks/useClientRatingManagement";
import type { ClientOwnReview } from "@/types/clientRating.type";

const formatReviewDate = (value?: string | null) => {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(date);
};

function MyReviewsSection({
  isError,
  isLoading,
  onRetry,
  reviews,
}: {
  isError: boolean;
  isLoading: boolean;
  onRetry: () => void;
  reviews: ClientOwnReview[];
}) {
  const [detailItem, setDetailItem] = useState<ClientOwnReview | null>(null);
  const [editItem, setEditItem] = useState<ClientOwnReview | null>(null);
  const [deleteItem, setDeleteItem] = useState<ClientOwnReview | null>(null);
  const deleteRatingMutation = useDeleteClientRating();

  if (isLoading) return <AIServiceLoading />;

  if (isError && reviews.length === 0) {
    return (
      <div className="rounded-md border border-border bg-card py-12 text-center">
        <p className="font-extrabold text-foreground">Could not load your reviews</p>
        <Button type="button" variant="outline" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="rounded-md border border-border bg-card py-12 text-center">
        <Star className="mx-auto size-9 text-muted-foreground" />
        <p className="mt-3 font-extrabold text-foreground">No reviews yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Reviews you submit for AI services and projects will appear here.
        </p>
      </div>
    );
  }

  const handleDelete = async () => {
    if (!deleteItem) return;

    try {
      await deleteRatingMutation.mutateAsync({
        ratingId: deleteItem.rating.ratingId,
        sourceId: deleteItem.sourceId,
        sourceType: deleteItem.sourceType,
      });
      setDeleteItem(null);
    } catch {
      // The mutation displays the backend error message.
    }
  };

  return (
    <>
      <div className="grid gap-4 xl:grid-cols-2">
        {reviews.map((item) => {
          const SourceIcon = item.sourceType === "AI_SERVICE" ? Bot : FolderCheck;

          return (
            <Card
              key={item.rating.ratingId}
              className="flex min-w-0 flex-col rounded-md border border-border p-4 shadow-sm"
            >
              <div className="flex min-w-0 items-start justify-between gap-3">
                <div className="min-w-0">
                  <Badge variant="outline" className="mb-2">
                    <SourceIcon className="size-3.5" />
                    {item.sourceType === "AI_SERVICE" ? "AI Service" : "Project"}
                  </Badge>
                  <h2 className="line-clamp-2 font-extrabold text-foreground">
                    {item.sourceTitle}
                  </h2>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatReviewDate(item.rating.updateAt ?? item.rating.createAt)}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <ExpertRatingStars rating={item.rating.rating} showValue />
                <span className="text-sm font-semibold text-muted-foreground">
                  {item.rating.expertName || "Expert"}
                </span>
              </div>

              <p className="mt-3 line-clamp-3 min-h-15 whitespace-pre-wrap break-words text-sm leading-5 text-muted-foreground">
                {item.rating.review?.trim() || "No written review."}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-md px-2"
                  onClick={() => setDetailItem(item)}
                >
                  <Eye className="size-4" />
                  Details
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-md px-2"
                  onClick={() => setEditItem(item)}
                >
                  <Pencil className="size-4" />
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-md border-destructive/30 px-2 text-destructive hover:bg-destructive/5 hover:text-destructive"
                  onClick={() => setDeleteItem(item)}
                >
                  <Trash2 className="size-4" />
                  Delete
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      <ClientRatingDetailDialog
        item={detailItem}
        onOpenChange={(open) => {
          if (!open) setDetailItem(null);
        }}
      />

      {editItem ? (
        <ClientRatingEditDialog
          key={editItem.rating.ratingId}
          item={editItem}
          onOpenChange={(open) => {
            if (!open) setEditItem(null);
          }}
        />
      ) : null}

      <ConfirmActionDialog
        open={Boolean(deleteItem)}
        onOpenChange={(open) => {
          if (!open && !deleteRatingMutation.isPending) setDeleteItem(null);
        }}
        title="Delete review?"
        description="This review will be permanently removed. You can submit a new review from the related item afterward."
        confirmLabel="Delete review"
        destructive
        isPending={deleteRatingMutation.isPending}
        onConfirm={() => void handleDelete()}
      />
    </>
  );
}

export default MyReviewsSection;
