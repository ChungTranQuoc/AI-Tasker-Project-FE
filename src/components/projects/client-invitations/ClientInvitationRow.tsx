import { CreditCard, Eye, FileText, Trash2, UserRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import type { InvitationResponse } from "@/types/invitation.type";
import type { ProjectCard as ProjectCardType } from "@/types/project.type";

import ClientInvitationDatesCell from "./ClientInvitationDatesCell";
import {
  canDeleteInvitation,
  formatStatus,
  getExpertLabel,
  isPaymentDeadlineExpired,
} from "./clientInvitationHelpers";
import {
  formatMoney,
  formatTimeLine,
  statusStyles,
} from "../../expert/expertInvitations/ExpertInvitationsHelperCode";

type ClientInvitationRowProps = {
  invitation: InvitationResponse;
  fundedProject?: ProjectCardType | null;
  isProjectLookupReady: boolean;
  isPaying: boolean;
  isDeleting: boolean;
  isDeletePending: boolean;
  onOpenDetail: (invitation: InvitationResponse) => void;
  onPay: (invitation: InvitationResponse) => void;
  onDelete: (invitation: InvitationResponse) => void;
  onPaymentDeadlineExpire: () => void;
};

export default function ClientInvitationRow({
  invitation,
  fundedProject,
  isProjectLookupReady,
  isPaying,
  isDeleting,
  isDeletePending,
  onOpenDetail,
  onPay,
  onDelete,
  onPaymentDeadlineExpire,
}: ClientInvitationRowProps) {
  const canPay =
    invitation.invitationStatus === "ACCEPTED" &&
    !isPaymentDeadlineExpired(invitation) &&
    !fundedProject &&
    isProjectLookupReady;
  const canDelete = canDeleteInvitation(invitation);

  return (
    <tr className="border-t transition-colors hover:bg-muted/30">
      <td className="px-4 py-5">
        <div className="font-semibold text-foreground">
          {invitation.projectTitle}
        </div>
        <div className="mt-2 flex items-center gap-2 text-muted-foreground">
          <UserRound className="size-4" />
          <span>{getExpertLabel(invitation)}</span>
        </div>
      </td>

      <td className="px-4 py-5">
        <div className="font-semibold text-primary">
          {formatMoney(invitation.finalOfferedPrice)}
        </div>
        <div className="mt-2 flex items-center gap-2 text-muted-foreground">
          <FileText className="size-4" />
          <span>{formatTimeLine(invitation)}</span>
        </div>
      </td>

      <td className="px-4 py-5">
        <Badge
          variant="secondary"
          className={cn(
            "border uppercase",
            statusStyles[invitation.invitationStatus],
          )}
        >
          {formatStatus(invitation.invitationStatus)}
        </Badge>
      </td>

      <ClientInvitationDatesCell
        invitation={invitation}
        fundedProject={fundedProject}
        onPaymentDeadlineExpire={onPaymentDeadlineExpire}
      />

      <td className="px-4 py-5">
        <div className="grid justify-items-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-36 justify-center"
            onClick={() => onOpenDetail(invitation)}
          >
            <Eye className="size-4" />
            Chi tiết
          </Button>

          {canPay && (
            <Button
              type="button"
              size="sm"
              className="w-36 justify-center"
              disabled={isPaying}
              onClick={() => onPay(invitation)}
            >
              {isPaying ? <Spinner /> : <CreditCard className="size-4" />}
              Thanh toán ký quỹ
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="w-36 justify-center"
            disabled={!canDelete || isDeletePending}
            title={
              canDelete
                ? "Xóa lời mời"
                : "Không thể xóa lời mời đang chờ"
            }
            onClick={() => onDelete(invitation)}
          >
            {isDeleting ? <Spinner /> : <Trash2 className="size-4" />}
            Xóa
          </Button>
        </div>
      </td>
    </tr>
  );
}
