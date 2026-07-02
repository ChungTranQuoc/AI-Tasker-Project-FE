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

    await onVerifyOtp(otp.trim());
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
              ? "Integrate bank account"
              : "Confirm verification OTP"}
          </DialogTitle>
          <DialogDescription>
            {step === "details"
              ? "AITasker will verify this payout account through SePay, then email an OTP before it becomes active."
              : "Enter the OTP sent to your email to finish connecting this payout account."}
          </DialogDescription>
        </DialogHeader>

        {step === "details" ? (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <div className="space-y-2">
                <Label htmlFor="wallet-bank-code">Bank code</Label>
                <Input
                  id="wallet-bank-code"
                  value={bankCode}
                  placeholder="VCB"
                  onChange={(event) => setBankCode(event.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="wallet-account-number">Account number</Label>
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
              <Label htmlFor="wallet-account-holder">Account holder</Label>
              <Input
                id="wallet-account-holder"
                value={accountHolderName}
                placeholder="NGUYEN VAN A"
                onChange={(event) => setAccountHolderName(event.target.value)}
              />
            </div>

            <div className="rounded-2xl border bg-muted/40 p-4 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 size-5 text-primary" />
                <p>
                  The account is used only for withdrawals after admin approval.
                  You can update it later with a new OTP confirmation.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? <Spinner /> : null}
                Send OTP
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
                OTP expires in 5 minutes.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="wallet-bank-otp">OTP code</Label>
              <Input
                id="wallet-bank-otp"
                value={otp}
                inputMode="numeric"
                maxLength={6}
                placeholder="123456"
                className="h-12 text-center text-xl font-bold tracking-[0.35em]"
                onChange={(event) => setOtp(event.target.value)}
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() => setStep("details")}
              >
                Back
              </Button>
              <Button type="submit" disabled={isSubmitting || otp.length < 6}>
                {isSubmitting ? <Spinner /> : null}
                Confirm account
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default BankAccountDialog;
