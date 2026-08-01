import { Circle, CreditCard, FileText, ListChecks } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { useInvitationDeadlineCountdown } from "@/hooks/useInvitationDeadlineCountdown";
import { cn } from "@/lib/utils";
import type { InvitationResponse } from "@/types/invitation.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";

import {
  formatDateTime,
  formatStatus,
  getExpertLabel,
  getPaymentDeadline,
  isPaymentDeadlineExpired,
} from "./clientInvitationHelpers";
import {
  formatDate,
  formatMoney,
  formatTimeLine,
  splitInvitationDetailText,
  statusStyles,
} from "../../expert/expertInvitations/ExpertInvitationsHelperCode";

type ClientInvitationDetailDialogProps = {
  invitation: InvitationResponse | null;
  fundedProject?: ProjectCardType | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPay: (invitation: InvitationResponse) => void;
  isProjectLookupReady: boolean;
  onPaymentDeadlineExpire: () => void;
  isPaying: boolean;
};

type DetailListProps = {
  title: string;
  value: string | null | undefined;
};

function DetailList({ title, value }: DetailListProps) {
  const items = splitInvitationDetailText(value);

  return (
    <div className="rounded-xl border bg-background p-4">
      <div className="mb-3 flex items-center gap-2 font-semibold">
        <ListChecks className="size-4 text-primary" />
        <h4>{title}</h4>
      </div>

      {items.length > 0 ? (
        <ul className="space-y-2 text-sm text-muted-foreground">
          {items.map((item) => (
            <li key={item} className="flex gap-2 leading-6">
              <Circle className="mt-2 size-2 shrink-0 fill-primary text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">Không có</p>
      )}
    </div>
  );
}

export default function ClientInvitationDetailDialog({
  invitation,
  fundedProject,
  open,
  onOpenChange,
  onPay,
  isProjectLookupReady,
  onPaymentDeadlineExpire,
  isPaying,
}: ClientInvitationDetailDialogProps) {
  const paymentDeadline = invitation ? getPaymentDeadline(invitation) : null;
  const shouldCountDownPayment =
    invitation?.invitationStatus === "ACCEPTED" &&
    Boolean(paymentDeadline) &&
    !fundedProject;
  const paymentCountdown = useInvitationDeadlineCountdown({
    deadline: paymentDeadline,
    enabled: shouldCountDownPayment,
    onExpire: onPaymentDeadlineExpire,
  });
  const canPay =
    invitation?.invitationStatus === "ACCEPTED" &&
    !isPaymentDeadlineExpired(invitation) &&
    !fundedProject &&
    isProjectLookupReady;

  if (!invitation) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-4xl lg:max-w-5xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {invitation.projectTitle}
          </DialogTitle>
          <DialogDescription>{getExpertLabel(invitation)}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid gap-4 rounded-xl border bg-muted/30 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-muted-foreground">Giá đề nghị</p>
              <p className="font-semibold">
                {formatMoney(invitation.finalOfferedPrice)}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">Thời gian</p>
              <p className="font-semibold">{formatTimeLine(invitation)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Trạng thái</p>
              <Badge
                variant="secondary"
                className={cn(
                  "mt-1 border uppercase",
                  statusStyles[invitation.invitationStatus],
                )}
              >
                {formatStatus(invitation.invitationStatus)}
              </Badge>
            </div>

            <div>
              <p className="text-muted-foreground">Bài đăng dự án</p>
              <p className="font-semibold">{invitation.jobPostTitle}</p>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-4">
            <div className="mb-3 flex items-center gap-2 font-semibold">
              <FileText className="size-4 text-primary" />
              <h4>Yêu cầu cuối cùng</h4>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
              {invitation.finalRequirement || "Không có"}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DetailList
              title="Kết quả mong đợi"
              value={invitation.expectedOutput}
            />
            <DetailList
              title="Tiêu chí nghiệm thu"
              value={invitation.acceptanceCriteria}
            />
          </div>

          <div className="grid gap-3 rounded-xl border p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-muted-foreground">Ngày tạo</p>
              <p className="font-medium">{formatDate(invitation.createAt)}</p>
            </div>

            {invitation.invitationStatus === "PENDING" ? (
              <div>
                <p className="text-muted-foreground">Hạn phản hồi</p>
                <p className="font-medium">
                  {formatDateTime(invitation.expiresAt)}
                </p>
              </div>
            ) : null}

            <div>
              <p className="text-muted-foreground">
                {fundedProject ? "Thanh toán" : "Hạn thanh toán"}
              </p>
              <p className="font-medium">
                {fundedProject
                  ? "Đã thanh toán ký quỹ"
                  : formatDateTime(paymentDeadline)}
              </p>
              {fundedProject ? (
                <p className="mt-1 text-xs font-semibold text-emerald-700">
                  Không gian làm việc đã sẵn sàng.
                </p>
              ) : shouldCountDownPayment ? (
                <p className="mt-1 text-xs font-semibold text-orange-700">
                  Thời gian còn lại: {paymentCountdown.isExpired
                    ? "Đang kiểm tra..."
                    : paymentCountdown.label}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Đóng
          </Button>
          {canPay && (
            <Button
              type="button"
              disabled={isPaying}
              onClick={() => onPay(invitation)}
            >
              {isPaying ? <Spinner /> : <CreditCard className="size-4" />}
              Thanh toán ký quỹ
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
