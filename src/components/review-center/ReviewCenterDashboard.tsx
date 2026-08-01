import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Clock3,
  RefreshCcw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import ExpertVerificationStatusCard from "@/components/expert/profile/ExpertVerificationStatusCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { useResubmitAIService } from "@/hooks/useAIServiceReview";
import { useMyAIServices } from "@/hooks/useMyAIServices";
import {
  formatAIServiceStatus,
  formatServiceFee,
  getAIServiceStatusBadgeClassName,
} from "@/lib/aiServiceFormat";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/models/routePath";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import type { RootState } from "@/redux/store";
import { getExpertProfileApi } from "@/services/expertApi";
import type { AIService, AIServiceStatus } from "@/types/aiService.type";

const formatDate = (value?: string | null) => {
  if (!value) return "N/A";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "N/A";

  return new Intl.DateTimeFormat("vi-VN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};

const reviewableStatuses: AIServiceStatus[] = [
  "DRAFT",
  "PENDING_REVIEW",
  "REJECTED",
  "OPEN",
];

function StatusMetric({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: number;
}) {
  return (
    <Card className="rounded-md border bg-card">
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Icon className="size-5" />
        </div>
        <div>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-xs font-semibold uppercase text-muted-foreground">
            {label}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function AIServicesReviewList({
  services,
  isLoading,
}: {
  services: AIService[];
  isLoading: boolean;
}) {
  const navigate = useNavigate();
  const resubmitMutation = useResubmitAIService();

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 rounded-md border bg-card p-6 text-muted-foreground">
        <Spinner />
        Đang tải trạng thái xét duyệt dịch vụ AI...
      </div>
    );
  }

  if (services.length === 0) {
    return (
      <div className="rounded-md border border-dashed bg-muted/30 p-6 text-sm text-muted-foreground">
        Chưa có dịch vụ AI nào được gửi.
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {services.map((service) => {
        const canResubmit =
          service.serviceStatus === "REJECTED" ||
          service.serviceStatus === "DRAFT";

        return (
          <Card key={service.serviceId} className="rounded-md border bg-card">
            <CardContent className="grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_220px]">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="min-w-0 truncate font-semibold text-foreground">
                    {service.serviceName}
                  </h3>
                  <Badge
                    className={cn(
                      "border",
                      getAIServiceStatusBadgeClassName(service.serviceStatus),
                    )}
                  >
                    {formatAIServiceStatus(service.serviceStatus)}
                  </Badge>
                </div>
                <p className="mt-1 text-sm font-semibold text-primary">
                  {formatServiceFee(service.serviceFee, service.currency)}
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {service.serviceDescription}
                </p>
                {service.rejectionReason ? (
                  <div className="mt-3 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    <p className="font-bold">Lý do từ chối</p>
                    <p className="mt-1 leading-6">{service.rejectionReason}</p>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-md bg-muted/35 p-3">
                <div className="space-y-1 text-xs text-muted-foreground">
                  <p>Ngày gửi: {formatDate(service.submittedAt)}</p>
                  <p>Ngày duyệt: {formatDate(service.reviewedAt)}</p>
                  <p>Lượt duyệt: {service.reviewCount ?? 1}</p>
                </div>
                <div className="grid gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      navigate(
                        `${ROUTES.EXPERT_PAGE}/${ROUTES.MYAISERVICES}/${service.serviceId}/edit`,
                      )
                    }
                  >
                    Chỉnh sửa
                  </Button>
                  {canResubmit ? (
                    <Button
                      type="button"
                      disabled={resubmitMutation.isPending}
                      onClick={() =>
                        resubmitMutation.mutate(service.serviceId)
                      }
                    >
                      <RefreshCcw
                        className={
                          resubmitMutation.isPending
                            ? "size-4 animate-spin"
                            : "size-4"
                        }
                      />
                      Gửi lại
                    </Button>
                  ) : null}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function ReviewCenterDashboard() {
  const currentUser = useSelector((state: RootState) => state.currentUser);
  const dispatch = useDispatch();
  const role = currentUser?.role;
  const isExpert = role === "EXPERT";
  const expertProfileId = currentUser?.expertProfile?.expertProfileId;
  const servicesQuery = useMyAIServices(isExpert);
  const expertProfileQuery = useQuery({
    queryKey: ["expert-profile", expertProfileId],
    queryFn: () => getExpertProfileApi(expertProfileId ?? 0),
    enabled: isExpert && Boolean(expertProfileId),
  });

  useEffect(() => {
    if (!currentUser || !expertProfileQuery.data) return;

    dispatch(
      setCurrentUser({
        ...currentUser,
        expertProfile: {
          ...expertProfileQuery.data,
          yearsOfExperience:
            expertProfileQuery.data.yearsOfExperience ??
            expertProfileQuery.data.yearOfExperience ??
            0,
        },
      }),
    );
  }, [currentUser?.userId, dispatch, expertProfileQuery.data]);

  const services = useMemo(
    () =>
      (servicesQuery.data ?? []).filter(
        (service) =>
          service.serviceStatus &&
          reviewableStatuses.includes(service.serviceStatus),
      ),
    [servicesQuery.data],
  );

  const pendingCount = services.filter(
    (service) => service.serviceStatus === "PENDING_REVIEW",
  ).length;
  const approvedCount = services.filter(
    (service) => service.serviceStatus === "OPEN",
  ).length;
  const issueCount =
    services.filter((service) => service.serviceStatus === "REJECTED").length;

  return (
    <section className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm font-bold uppercase text-primary">
          <ShieldCheck className="size-4" />
          Trung tâm đánh giá
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Trạng thái quản trị viên xét duyệt
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Theo dõi chứng chỉ và dịch vụ AI cần quản trị viên xử lý.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <StatusMetric icon={Clock3} label="Đang chờ" value={pendingCount} />
        <StatusMetric icon={CheckCircle2} label="Đã phê duyệt" value={approvedCount} />
        <StatusMetric icon={AlertTriangle} label="Cần xử lý" value={issueCount} />
      </div>

      {isExpert ? <ExpertVerificationStatusCard /> : null}

      {isExpert ? (
        <Card className="rounded-md border bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="size-5 text-primary" />
              Dịch vụ AI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AIServicesReviewList
              services={services}
              isLoading={servicesQuery.isLoading}
            />
          </CardContent>
        </Card>
      ) : null}

    </section>
  );
}

export default ReviewCenterDashboard;
