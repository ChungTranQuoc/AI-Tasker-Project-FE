import { Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import type { ModerationTarget } from "@/features/admin/content-moderation/types/adminContentModeration.type";
import { formatDateTime } from "@/features/admin/content-moderation/utils/formatDateTime";
import { getStatusClassName } from "@/features/admin/content-moderation/utils/getStatusClassName";
import { statusLabel } from "@/features/admin/content-moderation/utils/statusLabel";
import type { AIService } from "@/types/aiService.type";

type AIServiceModerationTableProps = {
  aiServices: AIService[];
  isLoading: boolean;
  onModerate: (target: ModerationTarget) => void;
};

function AIServiceModerationTable({
  aiServices,
  isLoading,
  onModerate,
}: AIServiceModerationTableProps) {
  return (
    <table className="w-full min-w-[1080px] text-sm">
      <thead className="bg-muted/50">
        <tr className="text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          <th className="px-6 py-4">Dịch vụ AI</th>
          <th className="px-6 py-4">Chủ sở hữu</th>
          <th className="px-6 py-4">Phí</th>
          <th className="px-6 py-4">Trạng thái</th>
          <th className="px-6 py-4">Đã duyệt</th>
          <th className="px-6 py-4 text-right">Thao tác</th>
        </tr>
      </thead>
      <tbody>
        {isLoading ? (
          <tr>
            <td colSpan={6} className="px-6 py-10">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Spinner />
                Đang tải dịch vụ AI...
              </div>
            </td>
          </tr>
        ) : null}
        {!isLoading && aiServices.length === 0 ? (
          <tr>
            <td
              colSpan={6}
              className="px-6 py-16 text-center text-muted-foreground"
            >
              Không tìm thấy dịch vụ AI.
            </td>
          </tr>
        ) : null}
        {aiServices.map((service) => (
          <tr key={service.serviceId} className="border-t hover:bg-muted/30">
            <td className="max-w-[360px] px-6 py-5">
              <div className="break-words font-semibold">
                {service.serviceName}
              </div>
              <p className="mt-1 line-clamp-2 break-words text-xs text-muted-foreground">
                {service.serviceDescription}
              </p>
            </td>
            <td className="max-w-[260px] px-6 py-5">
              <div className="break-words font-medium">
                {service.expertName ?? "Chuyên gia không xác định"}
              </div>
              <div className="mt-1 break-all text-xs text-muted-foreground">
                {service.expertEmail ??
                  `Chuyên gia #${
                    service.expertProfileId ?? service.expertUserId ?? "Không có"
                  }`}
              </div>
            </td>
            <td className="px-6 py-5 font-semibold text-primary">
              {formatWalletMoney(service.serviceFee ?? 0)}
            </td>
            <td className="px-6 py-5">
              <Badge className={getStatusClassName(service.serviceStatus)}>
                {statusLabel(service.serviceStatus)}
              </Badge>
            </td>
            <td className="px-6 py-5 text-muted-foreground">
              {formatDateTime(service.reviewedAt ?? service.submittedAt)}
            </td>
            <td className="px-6 py-5">
              <div className="flex justify-end">
                <Button
                  type="button"
                  variant="destructive"
                  disabled={service.serviceStatus === "DELETED"}
                  onClick={() =>
                    onModerate({
                      type: "AI_SERVICE",
                      item: service,
                    })
                  }
                >
                  <Trash2 className="size-4" />
                  Gỡ bỏ
                </Button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AIServiceModerationTable;
