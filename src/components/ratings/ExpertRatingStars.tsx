import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type ExpertRatingStarsProps = {
  rating: number;
  className?: string;
  showValue?: boolean;
};

function ExpertRatingStars({
  rating,
  className,
  showValue = false,
}: ExpertRatingStarsProps) {
  const normalizedRating = Math.min(5, Math.max(0, rating));
  const filledStars = Math.floor(normalizedRating);

  return (
    <span
      className={cn("inline-flex items-center gap-1", className)}
      aria-label={`${normalizedRating.toFixed(1)} out of 5 stars`}
    >
      <span className="inline-flex gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={cn(
              "size-4 text-muted-foreground/40",
              index < filledStars && "fill-amber-400 text-amber-400",
            )}
          />
        ))}
      </span>
      {showValue ? (
        <span className="text-sm font-extrabold text-foreground">
          {normalizedRating.toFixed(1)}
        </span>
      ) : null}
    </span>
  );
}

export default ExpertRatingStars;
