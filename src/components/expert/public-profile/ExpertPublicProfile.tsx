import {
  ArrowLeft,
  BadgeCheck,
  BriefcaseBusiness,
  FolderCheck,
  LayoutGrid,
  MessageSquareText,
  UserRound,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import ExpertRatingStars from "@/components/ratings/ExpertRatingStars";
import ExpertReviewsPanel from "@/components/ratings/ExpertReviewsPanel";
import { useExpertPublicProfile } from "@/hooks/useExpertPublicProfile";
import { formatServiceFee } from "@/lib/aiServiceFormat";
import { usePublicAIServiceAuthors } from "@/hooks/usePublicAIServiceAuthors";

type ProfileTab = "overview" | "services" | "reviews";

type ExpertIdentityState = {
  expertIdentity?: {
    expertProfileId: number;
    expertName?: string | null;
    expertAvatarUrl?: string | null;
  };
};

const profileTabs: Array<{
  value: ProfileTab;
  label: string;
  icon: typeof UserRound;
}> = [
  { value: "overview", label: "Tổng quan", icon: UserRound },
  { value: "services", label: "Dịch vụ AI", icon: LayoutGrid },
  { value: "reviews", label: "Đánh giá", icon: MessageSquareText },
];

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") || "CG"
  );
}

function ExpertPublicProfile({
  expertProfileId,
}: {
  expertProfileId: number;
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as ExpertIdentityState | null;
  const routeIdentity = locationState?.expertIdentity;
  const [activeTab, setActiveTab] = useState<ProfileTab>("overview");
  const profileQuery = useExpertPublicProfile(expertProfileId);
  const publicServicesQuery = usePublicAIServiceAuthors();
  const services = useMemo(
    () =>
      (publicServicesQuery.data ?? []).filter(
        (service) => service.expertProfileId === expertProfileId,
      ),
    [expertProfileId, publicServicesQuery.data],
  );
  const serviceIdentity = services[0];
  const displayName =
    routeIdentity?.expertName?.trim() ||
    serviceIdentity?.expertName?.trim() ||
    "Hồ sơ chuyên gia";
  const avatarUrl =
    routeIdentity?.expertAvatarUrl?.trim() ||
    serviceIdentity?.expertAvatarUrl?.trim() ||
    "";
  const profile = profileQuery.data;
  const category =
    typeof profile?.category === "string"
      ? profile.category
      : profile?.category?.categoryName;
  const skills = Array.isArray(profile?.skills)
    ? profile.skills.map((skill) => skill.skillName)
    : profile?.skills
        ?.split(",")
        .map((skill) => skill.trim())
        .filter(Boolean) ?? [];
  const yearsOfExperience =
    profile?.yearsOfExperience ?? profile?.yearOfExperience ?? 0;
  const ratingCount = services.reduce(
    (total, service) => total + (service.ratingCount ?? 0),
    0,
  );
  const weightedRatingTotal = services.reduce(
    (total, service) =>
      total + (service.rating ?? 0) * (service.ratingCount ?? 0),
    0,
  );
  const rating =
    ratingCount > 0
      ? weightedRatingTotal / ratingCount
      : (profile?.rating ?? 0);
  const isVerified = profile?.verification?.verificationStatus === "VERIFIED";

  return (
    <div className="min-h-[70vh] bg-background">
      <section className="border-b border-border bg-card">
        <div className="mx-auto w-full max-w-7xl px-5 py-7 lg:px-8 lg:py-9">
          <Button
            type="button"
            variant="ghost"
            className="-ml-3"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="size-4" />
            Quay lại
          </Button>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start">
            <Avatar className="size-24 border-4 border-background shadow-sm sm:size-28">
              <AvatarImage src={avatarUrl} alt={`Ảnh đại diện của ${displayName}`} />
              <AvatarFallback className="bg-primary/10 text-2xl font-black text-primary">
                {getInitials(displayName)}
              </AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="break-words text-3xl font-extrabold text-foreground">
                  {displayName}
                </h1>
                {isVerified ? (
                  <Badge className="border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <BadgeCheck className="size-3.5" />
                    Đã xác minh
                  </Badge>
                ) : null}
              </div>

              {category ? (
                <p className="mt-2 font-semibold text-muted-foreground">
                  {category}
                </p>
              ) : null}

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <ExpertRatingStars rating={rating} showValue />
                <span className="text-sm text-muted-foreground">
                  {ratingCount} lượt đánh giá
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <FolderCheck className="size-4" />
                  {profile?.completedProjects ?? 0} dự án đã hoàn thành
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <BriefcaseBusiness className="size-4" />
                  {services.length} dịch vụ công khai
                </span>
              </div>
            </div>
          </div>

          <div
            className="mt-7 grid w-full grid-cols-3 rounded-md bg-muted p-1 sm:w-fit"
            role="tablist"
            aria-label="Lượt xem hồ sơ chuyên gia"
          >
            {profileTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.value;

              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={
                    isActive
                      ? "flex min-h-9 items-center justify-center gap-1.5 rounded-sm bg-background px-3 text-xs font-extrabold text-foreground shadow-sm"
                      : "flex min-h-9 items-center justify-center gap-1.5 rounded-sm px-3 text-xs font-semibold text-muted-foreground hover:text-foreground"
                  }
                  onClick={() => setActiveTab(tab.value)}
                >
                  <Icon className="size-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-5 py-8 lg:px-8 lg:py-10">
        {activeTab === "overview" ? (
          <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_300px]">
            <section>
              <h2 className="text-xl font-extrabold">Giới thiệu chuyên gia</h2>
              {profileQuery.isLoading ? (
                <div className="mt-4 space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ) : profileQuery.isError ? (
                <div className="mt-4 border-l-2 border-amber-400 pl-4">
                  <p className="font-bold">Thông tin hồ sơ không khả dụng</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Thông tin hồ sơ bổ sung hiện không khả dụng.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-4"
                    onClick={() => void profileQuery.refetch()}
                  >
                    Thử lại
                  </Button>
                </div>
              ) : (
                <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-muted-foreground">
                  {profile?.bio?.trim() ||
                    "Chuyên gia này chưa thêm phần giới thiệu công khai."}
                </p>
              )}
            </section>

            <aside className="space-y-6 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <section>
                <h2 className="text-sm font-extrabold uppercase">
                  Kinh nghiệm
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {yearsOfExperience} năm
                </p>
              </section>

              <section>
                <h2 className="text-sm font-extrabold uppercase">Kỹ năng</h2>
                {skills.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-muted-foreground">
                    Chưa có kỹ năng công khai.
                  </p>
                )}
              </section>
            </aside>
          </div>
        ) : null}

        {activeTab === "services" ? (
          <section aria-labelledby="expert-services-title">
            <div className="border-b border-border pb-4">
              <h2 id="expert-services-title" className="text-xl font-extrabold">
                Dịch vụ AI công khai
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Các dịch vụ hiện được chuyên gia này công khai.
              </p>
            </div>

            {publicServicesQuery.isLoading ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((item) => (
                  <Skeleton key={item} className="aspect-[4/3] w-full" />
                ))}
              </div>
            ) : services.length === 0 ? (
              <div className="py-12 text-center">
                <LayoutGrid className="mx-auto size-9 text-muted-foreground" />
                <p className="mt-3 font-extrabold">Không có dịch vụ công khai</p>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((service) => (
                  <Card
                    key={service.serviceId}
                    className="h-full overflow-hidden rounded-md shadow-none"
                  >
                    <div className="aspect-[4/3] overflow-hidden border-b bg-muted/45 p-2">
                      {service.serviceImage ? (
                        <img
                          src={service.serviceImage}
                          alt={service.serviceName}
                          className="size-full rounded-sm object-contain"
                        />
                      ) : (
                        <div className="flex size-full items-center justify-center text-xs font-semibold text-muted-foreground">
                          Không có ảnh
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="line-clamp-2 min-h-12 font-extrabold leading-6">
                        {service.serviceName}
                      </h3>
                      <p className="mt-2 text-lg font-black text-primary">
                        {formatServiceFee(service.serviceFee, service.currency)}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <ExpertRatingStars rating={service.rating ?? 0} />
                        <span className="shrink-0 text-xs text-muted-foreground">
                          {service.ratingCount ?? 0} lượt đánh giá
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </section>
        ) : null}

        {activeTab === "reviews" ? (
          <ExpertReviewsPanel expertProfileId={expertProfileId} />
        ) : null}
      </div>
    </div>
  );
}

export default ExpertPublicProfile;
