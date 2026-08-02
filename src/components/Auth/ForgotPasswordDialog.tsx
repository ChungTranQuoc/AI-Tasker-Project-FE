import type { FormEvent } from "react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { MailCheck } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  authForgotPassword,
  authResetPassword,
} from "@/services/authService";
import type { ApiError } from "@/types/ApiError.type";
import type {
  ForgotPasswordRequest,
  ResetPasswordRequest,
} from "@/types/auth";
import { normalizeOtp, OTP_LENGTH } from "@/utils/otp";

type ForgotPasswordDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const getAuthErrorMessage = (error: ApiError) =>
  error.response?.data?.messages ??
  error.response?.data?.message ??
  "Đặt lại mật khẩu thất bại";

function ForgotPasswordDialog({
  open,
  onOpenChange,
}: ForgotPasswordDialogProps) {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState<"EMAIL" | "RESET">("EMAIL");

  const forgotPasswordMutation = useMutation<void, ApiError, ForgotPasswordRequest>({
    mutationFn: authForgotPassword,
    onSuccess: () => {
      toast.success("Mã OTP đặt lại mật khẩu đã được gửi tới email của bạn");
      setStep("RESET");
    },
    onError: (error) => {
      toast.error(getAuthErrorMessage(error));
    },
  });

  const resetPasswordMutation = useMutation<void, ApiError, ResetPasswordRequest>({
    mutationFn: authResetPassword,
    onSuccess: () => {
      toast.success("Đặt lại mật khẩu thành công");
      setOtp("");
      setNewPassword("");
      setStep("EMAIL");
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(getAuthErrorMessage(error));
    },
  });

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setOtp("");
      setNewPassword("");
      setStep("EMAIL");
    }

    onOpenChange(nextOpen);
  };

  const handleEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      toast.error("Vui lòng nhập email");
      return;
    }

    setEmail(trimmedEmail);
    forgotPasswordMutation.mutate({ email: trimmedEmail });
  };

  const handleResetSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const normalizedOtp = normalizeOtp(otp);

    if (
      !trimmedEmail ||
      normalizedOtp.length !== OTP_LENGTH ||
      newPassword.length < 8
    ) {
      toast.error("Nhập email, mã OTP gồm 6 số và mật khẩu có ít nhất 8 ký tự");
      return;
    }

    resetPasswordMutation.mutate({
      email: trimmedEmail,
      otp: normalizedOtp,
      newPassword,
    });
  };

  const isSubmitting =
    forgotPasswordMutation.isPending || resetPasswordMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MailCheck className="size-5 text-primary" />
            Đặt lại mật khẩu
          </DialogTitle>
          <DialogDescription>
            {step === "EMAIL"
              ? "Nhập email của bạn, chúng tôi sẽ gửi mã OTP đặt lại mật khẩu."
              : "Nhập mã OTP trong email và chọn mật khẩu mới."}
          </DialogDescription>
        </DialogHeader>

        {step === "EMAIL" ? (
          <form className="space-y-4" onSubmit={handleEmailSubmit}>
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input
                type="email"
                value={email}
                placeholder="ban@example.com"
                autoComplete="email"
                disabled={isSubmitting}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {forgotPasswordMutation.isPending ? "Đang gửi..." : "Gửi mã OTP"}
            </Button>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={handleResetSubmit}>
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input
                type="email"
                value={email}
                autoComplete="email"
                disabled={isSubmitting}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel>OTP</FieldLabel>
              <Input
                value={otp}
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]*"
                maxLength={OTP_LENGTH}
                placeholder="123456"
                disabled={isSubmitting}
                onChange={(event) => setOtp(normalizeOtp(event.target.value))}
              />
            </Field>
            <Field>
              <FieldLabel>Mật khẩu mới</FieldLabel>
              <Input
                type="password"
                value={newPassword}
                autoComplete="new-password"
                placeholder="Ít nhất 8 ký tự"
                disabled={isSubmitting}
                onChange={(event) => setNewPassword(event.target.value)}
              />
            </Field>
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() => setStep("EMAIL")}
              >
                Quay lại
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {resetPasswordMutation.isPending ? "Đang đặt lại..." : "Đặt lại mật khẩu"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default ForgotPasswordDialog;
