import { Loader2, Star } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateClientServiceRating } from "@/hooks/useCreateClientServiceRating";
import type { ClientServiceResponse } from "@/types/aiService.type";

type ClientServiceRatingDialogProps = {
  item: ClientServiceResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const starValues = [1, 2, 3, 4, 5] as const;

function ClientServiceRatingDialog({
  item,
  open,
  onOpenChange,
}: ClientServiceRatingDialogProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [review, setReview] = useState("");
  const [ratingError, setRatingError] = useState("");
  const createRatingMutation = useCreateClientServiceRating();

  const resetForm = () => {
    setRating(0);
    setHoveredRating(0);
    setReview("");
    setRatingError("");
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (createRatingMutation.isPending) return;
    if (!nextOpen) resetForm();
    onOpenChange(nextOpen);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!item) return;
    if (rating < 1 || rating > 5) {
      setRatingError("Please select a star rating");
      return;
    }

    try {
      await createRatingMutation.mutateAsync({
        serviceId: item.serviceId,
        payload: {
          rating,
          review: review.trim(),
        },
      });
      resetForm();
      onOpenChange(false);
    } catch {
      // The mutation displays the backend error message.
    }
  };

  const visibleRating = hoveredRating || rating;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-lg font-extrabold">
              Review AI Service
            </DialogTitle>
            <DialogDescription className="line-clamp-2 pr-7">
              {item?.serviceName ?? "Purchased AI service"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-6">
            <fieldset>
              <legend className="text-sm font-bold text-foreground">
                Your rating
              </legend>
              <div
                className="mt-3 flex w-fit gap-1"
                onMouseLeave={() => setHoveredRating(0)}
              >
                {starValues.map((value) => {
                  const isActive = value <= visibleRating;

                  return (
                    <button
                      key={value}
                      type="button"
                      className="rounded p-1 outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      aria-label={`${value} star${value > 1 ? "s" : ""}`}
                      aria-pressed={rating === value}
                      onMouseEnter={() => setHoveredRating(value)}
                      onFocus={() => setHoveredRating(value)}
                      onBlur={() => setHoveredRating(0)}
                      onClick={() => {
                        setRating(value);
                        setRatingError("");
                      }}
                    >
                      <Star
                        className={
                          isActive
                            ? "size-8 fill-amber-400 text-amber-400"
                            : "size-8 text-muted-foreground/45"
                        }
                      />
                    </button>
                  );
                })}
              </div>
              {ratingError ? (
                <p className="mt-2 text-sm font-medium text-destructive">
                  {ratingError}
                </p>
              ) : null}
            </fieldset>

            <div className="space-y-2">
              <Label htmlFor="client-service-review">Your review</Label>
              <Textarea
                id="client-service-review"
                value={review}
                className="min-h-28 resize-y"
                placeholder="Share your experience with this AI service..."
                disabled={createRatingMutation.isPending}
                onChange={(event) => setReview(event.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={createRatingMutation.isPending}
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createRatingMutation.isPending}
            >
              {createRatingMutation.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Star className="size-4" />
              )}
              {createRatingMutation.isPending
                ? "Submitting..."
                : "Submit review"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ClientServiceRatingDialog;
