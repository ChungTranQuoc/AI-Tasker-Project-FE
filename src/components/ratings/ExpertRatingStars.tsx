import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

type ExpertRatingStarsProps = {
  rating: number;
  className?: string;
  spread?: boolean;
  showValue?: boolean;
};

function ExpertRatingStars({
  rating,
  className,
  spread = false,
  showValue = false,
}: ExpertRatingStarsProps) {
  const normalizedRating = Math.min(5, Math.max(0, rating));
  const filledStars = Math.floor(normalizedRating);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1",
        spread && "w-full",
        className,
      )}
      aria-label={`${normalizedRating.toFixed(1)} trên 5 sao`}
    >
      <span
        className={cn(
          "inline-flex gap-0.5",
          spread && "w-full justify-center gap-3",
        )}
        aria-hidden="true"
      >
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
