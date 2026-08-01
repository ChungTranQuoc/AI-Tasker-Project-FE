import { FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { ROUTES } from "@/models/routePath";
import type { InvitationResponse } from "@/types/invitation.type";
import { normalizeTimelineLabel } from "@/utils/timeline";

type ExpertInvitationsProps = {
  invitations: InvitationResponse[];
  isLoading?: boolean;
};

const formatMoney = (value: number) =>
  `${value.toLocaleString("vi-VN")} VND`;

function ExpertInvitations({
  invitations,
  isLoading = false,
}: ExpertInvitationsProps) {
  const navigate = useNavigate();
  const pendingInvitations = invitations.filter(
    (invitation) => invitation.invitationStatus === "PENDING",
  );
  const previewInvitations = pendingInvitations.slice(0, 2);

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-xl">Lời mời đang hiệu lực</CardTitle>
        <Badge variant="secondary">{pendingInvitations.length} mới</Badge>
      </CardHeader>

      <CardContent className="space-y-4">
        {isLoading ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner />
            Đang tải lời mời...
          </div>
        ) : previewInvitations.length ? (
          previewInvitations.map((item) => (
          <div key={item.invitationId} className="rounded-lg border p-4">
            <div className="flex gap-4">
              <div className="flex size-10 items-center justify-center rounded-md bg-muted">
                <FileText className="size-5 text-foreground" />
              </div>

              <div>
                <h3 className="font-semibold text-foreground">
                  {item.projectTitle}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {formatMoney(item.finalOfferedPrice)} Ngân sách -{" "}
                  {normalizeTimelineLabel(item.finalTimeline)}
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <Button
                type="button"
                className="flex-1"
                onClick={() =>
                  navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.EXPERTINVITATIONS}`)
                }
              >
                Xem xét
              </Button>
            </div>
          </div>
        ))
        ) : (
          <p className="text-sm text-muted-foreground">
            Không có lời mời đang chờ.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

export default ExpertInvitations;
