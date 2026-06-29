import { type FormEvent, useEffect, useState } from "react";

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
  onSubmit: (payload: UserBankAccountRequest) => void;
};

const BankAccountDialog = ({
  account,
  isSubmitting,
  open,
  onOpenChange,
  onSubmit,
}: BankAccountDialogProps) => {
  const [bankCode, setBankCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolderName, setAccountHolderName] = useState("");

  useEffect(() => {
    if (!open) return;

    setBankCode(account?.bankCode ?? "");
    setAccountNumber(account?.accountNumber ?? "");
    setAccountHolderName(account?.accountHolderName ?? "");
  }, [account, open]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onSubmit({
      bankCode: bankCode.trim(),
      accountNumber: accountNumber.trim(),
      accountHolderName: accountHolderName.trim(),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Integrate bank account</DialogTitle>
          <DialogDescription>
            Add a payout bank account. The backend validates the account number
            format and marks it as verified.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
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

          <div className="space-y-2">
            <Label htmlFor="wallet-account-holder">Account holder</Label>
            <Input
              id="wallet-account-holder"
              value={accountHolderName}
              placeholder="NGUYEN VAN A"
              onChange={(event) => setAccountHolderName(event.target.value)}
            />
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
              Verify account
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BankAccountDialog;
