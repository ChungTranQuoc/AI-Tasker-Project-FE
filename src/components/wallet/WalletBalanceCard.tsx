import {
  CreditCard,
  Eye,
  EyeOff,
  Landmark,
  Pencil,
  PlusCircle,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { RootState } from "@/redux/store";
import type {
  UserBankAccountRequest,
  UserBankAccountResponse,
  UserWalletResponse,
} from "@/types/payment.type";
import BankAccountDialog from "./BankAccountDialog";
import WalletDepositDialog from "./WalletDepositDialog";
import WalletWithdrawDialog from "./WalletWithdrawDialog";
import { formatWalletMoney } from "./walletFormat";

type WalletBalanceCardProps = {
  bankAccount?: UserBankAccountResponse | null;
  isBankAccountSubmitting: boolean;
  isDepositSubmitting: boolean;
  isWithdrawSubmitting: boolean;
  isLoading: boolean;
  wallet?: UserWalletResponse;
  onBankAccountSubmit: (payload: UserBankAccountRequest) => Promise<unknown>;
  onBankAccountOtpSubmit: (otp: string) => Promise<unknown>;
  onDepositSubmit: (amount: number) => void;
  onWithdrawSubmit: (amount: number) => void;
};

const maskAccountNumber = (value?: string | null) => {
  if (!value) return "Chưa có số tài khoản";

  const visible = value.slice(-4);
  return `${"*".repeat(Math.max(value.length - 4, 4))}${visible}`;
};

function WalletBalanceCard({
  bankAccount,
  isBankAccountSubmitting,
  isDepositSubmitting,
  isWithdrawSubmitting,
  isLoading,
  wallet,
  onBankAccountSubmit,
  onBankAccountOtpSubmit,
  onDepositSubmit,
  onWithdrawSubmit,
}: WalletBalanceCardProps) {
  const currentUser = useSelector((state: RootState) => state.currentUser);
  const [isBalanceVisible, setIsBalanceVisible] = useState(false);
  const [isAccountVisible, setIsAccountVisible] = useState(false);
  const [isBankDialogOpen, setIsBankDialogOpen] = useState(false);
  const [isDepositDialogOpen, setIsDepositDialogOpen] = useState(false);
  const [isWithdrawDialogOpen, setIsWithdrawDialogOpen] = useState(false);
  const balance = wallet?.balance ?? 0;
  const hasVerifiedBankAccount = Boolean(bankAccount?.verified);
  const hasWithdrawalRequest = Boolean(wallet?.requestWithdrawal);

  return (
    <Card className="rounded-2xl border bg-card p-7 shadow-none">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Số dư ví
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <p className="text-4xl font-black leading-none text-foreground">
              {isLoading
                ? "Đang tải..."
                : isBalanceVisible
                  ? formatWalletMoney(balance, wallet?.currency)
                  : "********"}
            </p>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 rounded-full"
              onClick={() => setIsBalanceVisible((value) => !value)}
            >
              {isBalanceVisible ? (
                <EyeOff className="size-5" />
              ) : (
                <Eye className="size-5" />
              )}
              <span className="sr-only">Ẩn hoặc hiện số dư</span>
            </Button>
          </div>

          <p className="mt-3 text-sm text-muted-foreground">
            Số dư khả dụng để thanh toán dự án và mua hàng trên chợ dịch vụ
          </p>
          {hasWithdrawalRequest ? (
            <p className="mt-2 text-sm font-medium text-orange-600">
              Khoản rút đang chờ:{" "}
              {formatWalletMoney(
                wallet?.amountRequestWithdrawal ?? 0,
                wallet?.currency,
              )}
            </p>
          ) : null}

          <div className="my-7 border-t" />

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Thông tin tài khoản ngân hàng
          </p>

          {bankAccount ? (
            <div className="mt-4 flex min-h-24 items-center justify-between gap-4 rounded-2xl border p-5">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border bg-muted/40">
                  <Landmark className="size-7 text-foreground" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-lg font-bold text-foreground">
                      {bankAccount.accountHolderName ||
                        currentUser?.fullName ||
                        currentUser?.username ||
                        "Chủ tài khoản"}
                    </p>
                    {bankAccount.verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <ShieldCheck className="size-3" />
                        Đã xác minh
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-base text-muted-foreground">
                    <span>
                      {isAccountVisible
                        ? bankAccount.accountNumber
                        : maskAccountNumber(bankAccount.accountNumber)}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-7 rounded-full"
                      onClick={() => setIsAccountVisible((value) => !value)}
                    >
                      {isAccountVisible ? (
                        <EyeOff className="size-5" />
                      ) : (
                        <Eye className="size-5" />
                      )}
                      <span className="sr-only">
                        Ẩn hoặc hiện tài khoản ngân hàng
                      </span>
                    </Button>
                  </div>
                </div>
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-11 rounded-full"
                title="Chỉnh sửa tài khoản ngân hàng"
                onClick={() => setIsBankDialogOpen(true)}
              >
                <Pencil className="size-5" />
                <span className="sr-only">Chỉnh sửa tài khoản ngân hàng</span>
              </Button>
            </div>
          ) : (
            <div className="mt-4 min-h-[4.5rem] rounded-2xl border border-dashed p-5 text-center">
              <WalletCards className="mx-auto size-9 text-muted-foreground" />
              <p className="mt-3 font-semibold text-foreground">
                Chưa liên kết tài khoản ngân hàng
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Liên kết và xác minh tài khoản ngân hàng trước khi rút tiền.
              </p>
              <Button
                type="button"
                className="mt-4"
                onClick={() => setIsBankDialogOpen(true)}
              >
                <PlusCircle className="size-5" /> Liên kết tài khoản ngân hàng
              </Button>
            </div>
          )}
        </div>

        <div className="flex min-h-40 flex-col gap-3">
          <Button
            type="button"
            className="min-h-12 flex-1 rounded-2xl bg-primary text-lg font-extrabold text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary-dark"
            disabled={!wallet || isLoading}
            onClick={() => setIsDepositDialogOpen(true)}
          >
            <PlusCircle className="size-6" /> Nạp tiền
          </Button>
          <Button
            type="button"
            variant="outline"
            className="min-h-12 flex-1 rounded-2xl border-2 border-orange-100 bg-white text-lg font-extrabold shadow-sm hover:bg-orange-50"
            disabled={
              !wallet ||
              isLoading ||
              !hasVerifiedBankAccount ||
              hasWithdrawalRequest
            }
            title={
              !hasVerifiedBankAccount
                ? "Hãy liên kết tài khoản ngân hàng đã xác minh trước"
                : hasWithdrawalRequest
                  ? "Bạn đã có một yêu cầu rút tiền đang chờ"
                  : "Rút tiền"
            }
            onClick={() => setIsWithdrawDialogOpen(true)}
          >
            <CreditCard className="size-6" /> Rút tiền
          </Button>
          {!bankAccount && (
            <Button
              type="button"
              variant="outline"
              className="min-h-12 flex-1 rounded-2xl border-2 border-orange-100 bg-white text-lg font-extrabold shadow-sm hover:bg-orange-50"
              onClick={() => setIsBankDialogOpen(true)}
            >
              <Landmark className="size-6" /> Liên kết
            </Button>
          )}
        </div>
      </div>

      {isBankDialogOpen ? (
        <BankAccountDialog
          account={bankAccount}
          isSubmitting={isBankAccountSubmitting}
          open={isBankDialogOpen}
          onOpenChange={setIsBankDialogOpen}
          onSubmit={onBankAccountSubmit}
          onVerifyOtp={async (otp) => {
            await onBankAccountOtpSubmit(otp);
            setIsBankDialogOpen(false);
          }}
        />
      ) : null}
      <WalletDepositDialog
        isSubmitting={isDepositSubmitting}
        open={isDepositDialogOpen}
        onOpenChange={setIsDepositDialogOpen}
        onSubmit={(amount) => {
          onDepositSubmit(amount);
          setIsDepositDialogOpen(false);
        }}
      />
      {isWithdrawDialogOpen ? (
        <WalletWithdrawDialog
          bankAccount={bankAccount}
          isSubmitting={isWithdrawSubmitting}
          open={isWithdrawDialogOpen}
          wallet={wallet}
          onOpenChange={setIsWithdrawDialogOpen}
          onSubmit={(amount) => {
            onWithdrawSubmit(amount);
            setIsWithdrawDialogOpen(false);
          }}
        />
      ) : null}
    </Card>
  );
}

export default WalletBalanceCard;
