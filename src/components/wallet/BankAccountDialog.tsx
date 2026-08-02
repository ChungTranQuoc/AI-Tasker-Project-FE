import { type FormEvent, useState } from "react";
import { Landmark, MailCheck, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import type {
  UserBankAccountRequest,
  UserBankAccountResponse,
} from "@/types/payment.type";
import { normalizeOtp, OTP_LENGTH } from "@/utils/otp";

type BankAccountDialogProps = {
  account?: UserBankAccountResponse | null;
  isSubmitting: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (payload: UserBankAccountRequest) => Promise<unknown>;
  onVerifyOtp: (otp: string) => Promise<unknown>;
};

const BankAccountDialog = ({
  account,
  isSubmitting,
  open,
  onOpenChange,
  onSubmit,
  onVerifyOtp,
}: BankAccountDialogProps) => {
  const [bankCode, setBankCode] = useState(account?.bankCode ?? "");
  const [accountNumber, setAccountNumber] = useState(account?.accountNumber ?? "");
  const [accountHolderName, setAccountHolderName] = useState(
    account?.accountHolderName ?? "",
  );
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"details" | "otp">("details");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    await onSubmit({
      bankCode: bankCode.trim(),
      accountNumber: accountNumber.trim(),
      accountHolderName: accountHolderName.trim(),
    });
    setStep("otp");
  };

  const handleVerifyOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedOtp = normalizeOtp(otp);
    if (normalizedOtp.length !== OTP_LENGTH) return;

    await onVerifyOtp(normalizedOtp);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            {step === "details" ? (
              <Landmark className="size-6" />
            ) : (
              <MailCheck className="size-6" />
            )}
          </div>
          <DialogTitle>
            {step === "details"
              ? "Liên kết tài khoản ngân hàng"
              : "Xác nhận mã OTP"}
          </DialogTitle>
          <DialogDescription>
            {step === "details"
              ? "AITasker sẽ xác minh tài khoản nhận tiền này qua SePay, sau đó gửi mã OTP qua email trước khi kích hoạt."
              : "Nhập mã OTP được gửi tới email để hoàn tất liên kết tài khoản nhận tiền."}
          </DialogDescription>
        </DialogHeader>

        {step === "details" ? (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <div className="space-y-2">
                <Label htmlFor="wallet-bank-code">Mã ngân hàng</Label>
                <Input
                  id="wallet-bank-code"
                  value={bankCode}
                  placeholder="VCB"
                  onChange={(event) => setBankCode(event.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="wallet-account-number">Số tài khoản</Label>
                <Input
                  id="wallet-account-number"
                  value={accountNumber}
                  inputMode="numeric"
                  placeholder="0123456789"
                  onChange={(event) => setAccountNumber(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="wallet-account-holder">Chủ tài khoản</Label>
              <Input
                id="wallet-account-holder"
                value={accountHolderName}
                placeholder="NGUYỄN VĂN A"
                onChange={(event) => setAccountHolderName(event.target.value)}
              />
            </div>

            <div className="rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 text-primary" />
                <p>
                  Tài khoản chỉ được dùng để rút tiền sau khi quản trị viên phê duyệt. Bạn có thể cập nhật sau bằng một lần xác nhận OTP mới.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? <Spinner /> : null}
                Gửi mã OTP
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={handleVerifyOtp}>
            <div className="rounded-2xl border bg-muted/40 p-4 text-sm">
              <p className="font-semibold text-foreground">
                {bankCode.toUpperCase()} · {accountNumber.slice(-4).padStart(8, "*")}
              </p>
              <p className="mt-1 text-muted-foreground">
                Mã OTP hết hạn sau 5 phút.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="wallet-bank-otp">Mã OTP</Label>
              <Input
                id="wallet-bank-otp"
                value={otp}
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]*"
                maxLength={OTP_LENGTH}
                placeholder="123456"
                className="h-12 text-center text-xl font-bold tracking-[0.35em]"
                onChange={(event) => setOtp(normalizeOtp(event.target.value))}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() => setStep("details")}
              >
                Quay lại
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || otp.length !== OTP_LENGTH}
              >
                {isSubmitting ? <Spinner /> : null}
                Xác nhận tài khoản
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BankAccountDialog;
