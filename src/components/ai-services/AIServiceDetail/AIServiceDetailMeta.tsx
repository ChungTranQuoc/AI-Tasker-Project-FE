import { MessageSquareText } from "lucide-react";

import ExpertRatingStars from "@/components/ratings/ExpertRatingStars";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatServiceFee } from "@/lib/aiServiceFormat";
import type { AIService } from "@/types/aiService.type";

type AIServiceDetailMetaProps = {
  serviceName: AIService["serviceName"];
  serviceDescription: AIService["serviceDescription"];
  serviceFee: AIService["serviceFee"];
  currency?: string;
  category?: AIService["category"];
  skills?: AIService["skills"];
  rating?: AIService["rating"];
  ratingCount?: AIService["ratingCount"];
  canViewReviews: boolean;
  onViewReviews: () => void;
};

function AIServiceDetailMeta({
  serviceName,
  serviceDescription,
  serviceFee,
  currency,
  category,
  skills,
  rating,
  ratingCount,
  canViewReviews,
  onViewReviews,
}: AIServiceDetailMetaProps) {
  const reviewCount = ratingCount ?? 0;
  const hasReviews = reviewCount > 0 || (rating ?? 0) > 0;

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardContent className="space-y-6 p-5">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-4">
            <h1 className="min-w-0 break-words text-2xl font-extrabold tracking-tight text-foreground">
              {serviceName}
            </h1>
            <div className="flex min-h-11 w-fit max-w-full shrink-0 flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-amber-200 bg-amber-50/80 px-3 py-2 shadow-sm">
              <ExpertRatingStars
                rating={rating ?? 0}
                showValue
                className="[&_svg]:size-5"
              />
              {canViewReviews && hasReviews ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-8 rounded-md px-2 font-bold text-primary hover:bg-amber-100 hover:text-primary"
                  onClick={onViewReviews}
                >
                  <MessageSquareText className="size-4" />
                  {reviewCount > 0
                    ? `${reviewCount} lượt đánh giá`
                    : "Xem đánh giá"}
                </Button>
              ) : (
                <span className="text-sm font-semibold text-muted-foreground">
                  {reviewCount} lượt đánh giá
                </span>
              )}
            </div>
          </div>
          <p className="text-sm leading-6 text-muted-foreground">
            {serviceDescription}
          </p>
          <div className="text-lg font-bold text-foreground">
            {formatServiceFee(serviceFee, currency)}
          </div>
        </div>

        <Separator />

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-border bg-background p-4">
            <p className="text-xs font-bold uppercase text-muted-foreground">
              Danh mục
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-foreground">
              {category?.categoryName ?? "Không có"}
            </p>
          </div>
          <div className="rounded-md border border-border bg-background p-4">
            <p className="text-xs font-bold uppercase text-muted-foreground">
              Phí
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-foreground">
              {formatServiceFee(serviceFee, currency)}
            </p>
          </div>

          {skills && skills.length > 0 ? (
            <div className="rounded-md border border-border bg-background p-4 sm:col-span-2">
              <p className="text-xs font-bold uppercase text-muted-foreground">
                Kỹ năng cần thiết
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge key={skill.skillId} variant="secondary">
                    {skill.skillName}
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

export default AIServiceDetailMeta;
