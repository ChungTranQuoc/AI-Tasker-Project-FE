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

type ForgotPasswordDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const getAuthErrorMessage = (error: ApiError) =>
  error.response?.data?.messages ??
  error.response?.data?.message ??
  "Password reset failed";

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
      toast.success("Reset OTP sent to your email");
      setStep("RESET");
    },
    onError: (error) => {
      toast.error(getAuthErrorMessage(error));
    },
  });

  const resetPasswordMutation = useMutation<void, ApiError, ResetPasswordRequest>({
    mutationFn: authResetPassword,
    onSuccess: () => {
      toast.success("Password reset successfully");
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
      toast.error("Please enter your email");
      return;
    }

    setEmail(trimmedEmail);
    forgotPasswordMutation.mutate({ email: trimmedEmail });
  };

  const handleResetSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedOtp = otp.trim();

    if (!trimmedEmail || !trimmedOtp || newPassword.length < 8) {
      toast.error("Enter email, OTP, and a password with at least 8 characters");
      return;
    }

    resetPasswordMutation.mutate({
      email: trimmedEmail,
      otp: trimmedOtp,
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
            Reset password
          </DialogTitle>
          <DialogDescription>
            {step === "EMAIL"
              ? "Enter your email and we will send a reset OTP."
              : "Enter the OTP from your email and choose a new password."}
          </DialogDescription>
        </DialogHeader>

        {step === "EMAIL" ? (
          <form className="space-y-4" onSubmit={handleEmailSubmit}>
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input
                type="email"
                value={email}
                placeholder="you@example.com"
                autoComplete="email"
                disabled={isSubmitting}
                onChange={(event) => setEmail(event.target.value)}
              />
            </Field>
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {forgotPasswordMutation.isPending ? "Sending..." : "Send OTP"}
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
                maxLength={6}
                placeholder="123456"
                disabled={isSubmitting}
                onChange={(event) => setOtp(event.target.value)}
              />
            </Field>
            <Field>
              <FieldLabel>New password</FieldLabel>
              <Input
                type="password"
                value={newPassword}
                autoComplete="new-password"
                placeholder="At least 8 characters"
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
                Back
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {resetPasswordMutation.isPending ? "Resetting..." : "Reset password"}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default ForgotPasswordDialog;
