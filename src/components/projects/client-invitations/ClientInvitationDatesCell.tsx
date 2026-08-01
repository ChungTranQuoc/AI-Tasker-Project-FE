import { CalendarDays } from "lucide-react";

import { useInvitationDeadlineCountdown } from "@/hooks/useInvitationDeadlineCountdown";
import type { InvitationResponse } from "@/types/invitation.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";

import { formatDate } from "../../expert/expertInvitations/ExpertInvitationsHelperCode";
import {
  canHavePaymentDeadline,
  formatDateTime,
  getPaymentDeadline,
} from "./clientInvitationHelpers";

type ClientInvitationDatesCellProps = {
  invitation: InvitationResponse;
  fundedProject?: ProjectCardType | null;
  onPaymentDeadlineExpire: () => void;
};

export default function ClientInvitationDatesCell({
  invitation,
  fundedProject,
  onPaymentDeadlineExpire,
}: ClientInvitationDatesCellProps) {
  const paymentDeadline = getPaymentDeadline(invitation);
  const shouldCountDownPayment =
    invitation.invitationStatus === "ACCEPTED" &&
    Boolean(paymentDeadline) &&
    !fundedProject;
  const paymentCountdown = useInvitationDeadlineCountdown({
    deadline: paymentDeadline,
    enabled: shouldCountDownPayment,
    onExpire: onPaymentDeadlineExpire,
  });

  return (
    <td className="px-4 py-5 text-xs text-muted-foreground">
      <div className="flex items-center gap-2">
        <CalendarDays className="size-4 shrink-0" />
        <span>Ngày tạo: {formatDate(invitation.createAt)}</span>
      </div>
      {invitation.invitationStatus === "PENDING" ? (
        <div className="mt-2">
          Hạn phản hồi: {formatDateTime(invitation.expiresAt)}
        </div>
      ) : null}
      {fundedProject ? (
        <div className="mt-2 font-semibold text-emerald-700">
          Đã thanh toán ký quỹ. Không gian làm việc đã sẵn sàng.
        </div>
      ) : paymentDeadline && canHavePaymentDeadline(invitation) ? (
        <div className="mt-2">
          Hạn thanh toán: {formatDateTime(paymentDeadline)}
          {shouldCountDownPayment ? (
            <span className="ml-2 rounded-full border border-orange-200 bg-orange-50 px-2 py-0.5 font-semibold text-orange-700">
              {paymentCountdown.isExpired
                ? "Đang kiểm tra..."
                : paymentCountdown.label}
            </span>
          ) : null}
        </div>
      ) : null}
    </td>
  );
}
