import { type FormEvent, useMemo, useState } from "react";
import { ArrowUpRight, Landmark } from "lucide-react";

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
  UserBankAccountResponse,
  UserWalletResponse,
} from "@/types/payment.type";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";
import { formatWalletMoney } from "./walletFormat";

type WalletWithdrawDialogProps = {
  bankAccount?: UserBankAccountResponse | null;
  isSubmitting: boolean;
  open: boolean;
  wallet?: UserWalletResponse;
  onOpenChange: (open: boolean) => void;
  onSubmit: (amount: number) => void;
};

const maskAccountNumber = (value?: string | null) => {
  if (!value) return "No account";

  return "*".repeat(Math.max(value.length - 4, 4)) + value.slice(-4);
};

const WalletWithdrawDialog = ({
  bankAccount,
  isSubmitting,
  open,
  wallet,
  onOpenChange,
  onSubmit,
}: WalletWithdrawDialogProps) => {
  const [amount, setAmount] = useState(0);
  const balance = wallet?.balance ?? 0;
  const canWithdraw = Boolean(bankAccount?.verified) && balance > 0;
  const parsedAmount = useMemo(() => amount || 0, [amount]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canWithdraw || parsedAmount <= 0 || parsedAmount > balance) return;
    onSubmit(parsedAmount);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
            <ArrowUpRight className="size-6" />
          </div>
          <DialogTitle>Request withdrawal</DialogTitle>
          <DialogDescription>
            Enter the amount you want to withdraw. Admin approval is required
            before money is transferred to your bank account.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="rounded-2xl border bg-muted/40 p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-background">
                <Landmark className="size-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate font-semibold">
                  {bankAccount?.accountHolderName ?? "No bank account"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {bankAccount?.bankCode ?? "N/A"} ·{" "}
                  {maskAccountNumber(bankAccount?.accountNumber)}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="wallet-withdraw-amount">Amount</Label>
            <Input
              id="wallet-withdraw-amount"
              value={formatVndInput(amount)}
              inputMode="numeric"
              placeholder="1.000.000"
              onChange={(event) =>
                setAmount(parseVndInput(event.target.value, 0) ?? 0)
              }
            />
            <p className="text-xs text-muted-foreground">
              Available: {formatWalletMoney(balance, wallet?.currency)}
            </p>
          </div>

          {parsedAmount > balance ? (
            <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
              Withdrawal amount cannot exceed your wallet balance.
            </p>
          ) : null}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                isSubmitting ||
                !canWithdraw ||
                parsedAmount <= 0 ||
                parsedAmount > balance
              }
            >
              {isSubmitting ? <Spinner /> : null}
              Send request
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default WalletWithdrawDialog;
