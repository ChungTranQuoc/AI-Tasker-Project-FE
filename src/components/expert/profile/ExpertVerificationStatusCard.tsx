import { useState } from "react";
import {
  ExternalLink,
  FileCheck2,
  FileText,
  RefreshCcw,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import { isAxiosError } from "axios";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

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
import { uploadExpertCertificate } from "@/services/uploadExpertCertificate";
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

const statusLabels: Record<string, string> = {
  REJECTED: "Đã từ chối",
  SUBMITTED: "Đã gửi",
  UNKNOWN: "Chưa xác định",
  VERIFIED: "Đã xác minh",
};

function ExpertVerificationStatusCard() {
  const user = useSelector((state: RootState) => state.currentUser);
  const dispatch = useDispatch();
  const verification = user?.expertProfile?.verification ?? null;
  const status = getExpertVerificationStatus(user?.expertProfile) ?? "UNKNOWN";
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [isUploadingCertificate, setIsUploadingCertificate] = useState(false);
  const resubmitMutation = useResubmitExpertCertificate();
  const canResubmit = status !== "VERIFIED";

  const handleResubmit = async () => {
    const expertProfile = user?.expertProfile;
    if (!user || !expertProfile || !certificateFile) {
      toast.error("Vui lòng tải lên chứng chỉ dạng PDF.");
      return;
    }

    try {
      setIsUploadingCertificate(true);
      const certificateUrl = await uploadExpertCertificate(certificateFile);
      const nextVerification = await resubmitMutation.mutateAsync({
        certificateUrl,
      });

      dispatch(
        setCurrentUser({
          ...user,
          expertProfile: {
            ...expertProfile,
            verification: nextVerification,
          },
        }),
      );
      setCertificateFile(null);
    } catch (error) {
      if (!isAxiosError(error) && error instanceof Error) {
        toast.error(error.message);
      }
    } finally {
      setIsUploadingCertificate(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-primary" />
              Xác minh chuyên gia
            </CardTitle>
            <CardDescription>
              Bạn cần được quản trị viên phê duyệt trước khi sử dụng các tính năng chuyên gia.
            </CardDescription>
          </div>
          <Badge className={cn("border", statusClasses[status])}>
            {statusLabels[status]}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm leading-6 text-muted-foreground">
          {getExpertVerificationMessage(user?.expertProfile)}
        </p>

        {verification?.rejectReason ? (
          <div className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <p className="font-bold">Lý do từ chối</p>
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
              Mở chứng chỉ hiện tại
            </a>
          </Button>
        ) : null}

        {canResubmit ? (
          <div className="space-y-3 rounded-md border bg-muted/35 p-3">
            <label className="text-sm font-semibold text-foreground">
              Chứng chỉ PDF mới
            </label>
            <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed bg-background px-4 py-5 text-center transition-colors hover:border-primary hover:bg-primary/5">
              <Input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  setCertificateFile(file);
                  event.target.value = "";
                }}
              />
              <Upload className="size-5 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                {certificateFile ? "Thay tệp PDF" : "Tải chứng chỉ PDF lên"}
              </span>
              <span className="text-xs text-muted-foreground">
                Chỉ nhận PDF, tối đa 10 MB.
              </span>
            </label>

            {certificateFile ? (
              <div className="flex items-center justify-between gap-3 rounded-md border bg-card px-3 py-2 text-sm">
                <div className="flex min-w-0 items-center gap-2">
                  <FileText className="size-4 shrink-0 text-primary" />
                  <span className="truncate">{certificateFile.name}</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setCertificateFile(null)}
                >
                  <X className="size-4" />
                  <span className="sr-only">Gỡ chứng chỉ</span>
                </Button>
              </div>
            ) : null}

            <Button
              type="button"
              disabled={
                resubmitMutation.isPending ||
                isUploadingCertificate ||
                !certificateFile
              }
              onClick={handleResubmit}
            >
              {resubmitMutation.isPending || isUploadingCertificate ? (
                <RefreshCcw className="size-4 animate-spin" />
              ) : (
                <FileCheck2 className="size-4" />
              )}
              {verification ? "Gửi lại chứng chỉ" : "Gửi chứng chỉ"}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default ExpertVerificationStatusCard;
