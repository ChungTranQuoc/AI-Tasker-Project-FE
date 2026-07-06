import { useEffect, useState } from "react";
import { ExternalLink, FileCheck2, RefreshCcw, ShieldCheck } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import type { RootState } from "@/redux/store";
import { useResubmitExpertCertificate } from "@/hooks/useExpertVerification";
import { cn } from "@/lib/utils";
import {
  getExpertVerificationMessage,
  getExpertVerificationStatus,
} from "@/utils/expertProfile";

const statusClasses: Record<string, string> = {
  SUBMITTED: "border-amber-200 bg-amber-50 text-amber-700",
  VERIFIED: "border-emerald-200 bg-emerald-50 text-emerald-700",
  REJECTED: "border-red-200 bg-red-50 text-red-700",
  UNKNOWN: "border-border bg-muted text-muted-foreground",
};

function ExpertVerificationStatusCard() {
  const user = useSelector((state: RootState) => state.currentUser);
  const dispatch = useDispatch();
  const verification = user?.expertProfile?.verification ?? null;
  const status = getExpertVerificationStatus(user?.expertProfile) ?? "UNKNOWN";
  const [certificateUrl, setCertificateUrl] = useState(
    verification?.certificateUrl ?? "",
  );
  const resubmitMutation = useResubmitExpertCertificate();
  const canResubmit = status !== "VERIFIED";

  useEffect(() => {
    setCertificateUrl(verification?.certificateUrl ?? "");
  }, [verification?.certificateUrl]);

  const handleResubmit = () => {
    const expertProfile = user?.expertProfile;
    if (!user || !expertProfile || !certificateUrl.trim()) return;

    resubmitMutation.mutate(
      { certificateUrl: certificateUrl.trim() },
      {
        onSuccess: (nextVerification) => {
          dispatch(
            setCurrentUser({
              ...user,
              expertProfile: {
                ...expertProfile,
                verification: nextVerification,
              },
            }),
          );
        },
      },
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-primary" />
              Expert Verification
            </CardTitle>
            <CardDescription>
              Admin approval is required before using expert features.
            </CardDescription>
          </div>
          <Badge className={cn("border", statusClasses[status])}>{status}</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm leading-6 text-muted-foreground">
          {getExpertVerificationMessage(user?.expertProfile)}
        </p>

        {verification?.rejectReason ? (
          <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <p className="font-bold">Reject reason</p>
            <p className="mt-1 leading-6">{verification.rejectReason}</p>
          </div>
        ) : null}

        {verification?.certificateUrl ? (
          <Button variant="outline" asChild>
            <a
              href={verification.certificateUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink className="size-4" />
              Open current certificate
            </a>
          </Button>
        ) : null}

        {canResubmit ? (
          <div className="space-y-3 rounded-md border bg-muted/35 p-3">
            <label className="text-sm font-semibold text-foreground">
              Certificate URL
            </label>
            <Input
              value={certificateUrl}
              onChange={(event) => setCertificateUrl(event.target.value)}
              placeholder="https://..."
            />
            <Button
              type="button"
              disabled={resubmitMutation.isPending || !certificateUrl.trim()}
              onClick={handleResubmit}
            >
              {resubmitMutation.isPending ? (
                <RefreshCcw className="size-4 animate-spin" />
              ) : (
                <FileCheck2 className="size-4" />
              )}
              {verification ? "Resubmit certificate" : "Submit certificate"}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default ExpertVerificationStatusCard;
