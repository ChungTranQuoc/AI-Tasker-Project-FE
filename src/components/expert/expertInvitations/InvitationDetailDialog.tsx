import { Circle, FileText, ListChecks } from "lucide-react";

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
import { useInvitationDeadlineCountdown } from "@/hooks/useInvitationDeadlineCountdown";
import { cn } from "@/lib/utils";
import type { InvitationResponse } from "@/types/invitation.type";

import {
  formatDate,
  formatMoney,
  formatTimeLine,
  getClientLabel,
  splitInvitationDetailText,
  statusStyles,
} from "./ExpertInvitationsHelperCode";

type DetailDialogProps = {
  invitation: InvitationResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isResponding: boolean;
  canAccept: boolean;
  onAccept: (invitation: InvitationResponse) => void;
  onReject: (invitation: InvitationResponse) => void;
  onDeadlineExpire?: () => void;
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
        <p className="text-sm text-muted-foreground">N/A</p>
      )}
    </div>
  );
}

function InvitationDetailDialog({
  invitation,
  open,
  onOpenChange,
  isResponding,
  canAccept,
  onAccept,
  onReject,
  onDeadlineExpire,
}: DetailDialogProps) {
  const canRespond = invitation?.invitationStatus === "PENDING";
  const countdown = useInvitationDeadlineCountdown({
    deadline: invitation?.expiresAt,
    enabled: canRespond,
    onExpire: onDeadlineExpire,
  });

  if (!invitation) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-4xl lg:max-w-5xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {invitation.projectTitle}
          </DialogTitle>
          <DialogDescription>{getClientLabel(invitation)}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid gap-4 rounded-xl border bg-muted/30 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-muted-foreground">Offered price</p>
              <p className="font-semibold">
                {formatMoney(invitation.finalOfferedPrice)}
              </p>
            </div>

            <div>
              <p className="text-muted-foreground">Timeline</p>
              <p className="font-semibold">{formatTimeLine(invitation)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Status</p>
              <Badge
                variant="secondary"
                className={cn(
                  "mt-1 border uppercase",
                  statusStyles[invitation.invitationStatus],
                )}
              >
                {invitation.invitationStatus}
              </Badge>
            </div>

            <div>
              <p className="text-muted-foreground">Job post</p>
              <p className="font-semibold">{invitation.jobPostTitle}</p>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-4">
            <div className="mb-3 flex items-center gap-2 font-semibold">
              <FileText className="size-4 text-primary" />
              <h4>Final Requirement</h4>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
              {invitation.finalRequirement || "N/A"}
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <DetailList
              title="Expected output"
              value={invitation.expectedOutput}
            />
            <DetailList
              title="Acceptance criteria"
              value={invitation.acceptanceCriteria}
            />
          </div>

          <div className="grid gap-3 rounded-xl border p-4 text-sm sm:grid-cols-3">
            <div>
              <p className="text-muted-foreground">Created</p>
              <p className="font-medium">{formatDate(invitation.createAt)}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Expires</p>
              <p className="font-medium">{formatDate(invitation.expiresAt)}</p>
              {canRespond ? (
                <p className="mt-1 text-xs font-semibold text-amber-700">
                  Time left: {countdown.isExpired ? "Checking..." : countdown.label}
                </p>
              ) : null}
            </div>

            <div>
              <p className="text-muted-foreground">Responded</p>
              <p className="font-medium">
                {formatDate(invitation.respondedAt)}
              </p>
            </div>
          </div>
        </div>

        {canRespond && (
          <DialogFooter className="gap-2 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              disabled={isResponding}
              onClick={() => onReject(invitation)}
            >
              Reject
            </Button>
            <Button
              type="button"
              disabled={isResponding || !canAccept}
              title={
                canAccept
                  ? "Accept invitation"
                  : "Expert verification is required"
              }
              onClick={() => onAccept(invitation)}
            >
              Accept
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default InvitationDetailDialog;
