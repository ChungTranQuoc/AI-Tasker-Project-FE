import { type FormEvent, useState } from "react";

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
import { formatWalletMoney } from "@/components/wallet/walletFormat";
import { formatVndInput, parseVndInput } from "@/utils/vndFormat";

type WalletDepositDialogProps = {
  isSubmitting: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (amount: number) => void;
};

const WalletDepositDialog = ({
  isSubmitting,
  open,
  onOpenChange,
  onSubmit,
}: WalletDepositDialogProps) => {
  const [amount, setAmount] = useState(100000);
  const numericAmount = amount;
  const canSubmit = Number.isInteger(numericAmount) && numericAmount >= 10000;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) return;

    onSubmit(numericAmount);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nạp tiền vào ví</DialogTitle>
          <DialogDescription>
            Tạo phiên thanh toán SePay. Sau khi chuyển khoản, SePay có thể chuyển về trang thành công, hủy hoặc lỗi.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="wallet-deposit-amount">Số tiền</Label>
            <Input
              id="wallet-deposit-amount"
              value={formatVndInput(amount)}
              inputMode="numeric"
              onChange={(event) =>
                setAmount(parseVndInput(event.target.value, 0) ?? 0)
              }
            />
            <p className="text-xs text-muted-foreground">
              Số tiền nạp tối thiểu là {formatWalletMoney(10000)}.
            </p>
          </div>

          {canSubmit ? (
            <div className="rounded-lg border bg-muted/40 p-3 text-sm">
              Số tiền thanh toán:{" "}
              <span className="font-semibold">
                {formatWalletMoney(numericAmount)}
              </span>
            </div>
          ) : null}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Hủy
            </Button>
            <Button type="submit" disabled={!canSubmit || isSubmitting}>
              {isSubmitting ? <Spinner /> : null}
              Tiếp tục đến SePay
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default WalletDepositDialog;
