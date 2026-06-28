import { CreditCard, Eye, EyeOff, Landmark, Pencil, PlusCircle, WalletCards } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { RootState } from "@/redux/store";
import { formatWalletMoney } from "./walletFormat";

type BankAccount = {
  holderName: string;
  maskedNumber: string;
  accountNumber: string;
};

function WalletBalanceCard() {
  const currentUser = useSelector((state: RootState) => state.currentUser);
  const [isBalanceVisible, setIsBalanceVisible] = useState(false);
  const [isAccountVisible, setIsAccountVisible] = useState(false);
  const [bankAccount, setBankAccount] = useState<BankAccount | null>({
    holderName: currentUser?.fullName || currentUser?.username || "Account holder",
    maskedNumber: "**** **** 1234",
    accountNumber: "9704 1234 5678 1234",
  });

  const balance = 24_350_000;

  const handleAddBankAccount = () => {
    setBankAccount({
      holderName: currentUser?.fullName || currentUser?.username || "Account holder",
      maskedNumber: "**** **** 1234",
      accountNumber: "9704 1234 5678 1234",
    });
  };

  return (
    <Card className="rounded-2xl border bg-white p-7 shadow-none">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-700">
            Wallet Balance
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <p className="text-4xl font-black leading-none text-zinc-950">
              {isBalanceVisible ? formatWalletMoney(balance) : "••••••••"}
            </p>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 rounded-full"
              onClick={() => setIsBalanceVisible((value) => !value)}
            >
              {isBalanceVisible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
              <span className="sr-only">Toggle balance visibility</span>
            </Button>
          </div>

          <p className="mt-3 text-sm text-slate-600">
            Available balance for project payments
          </p>

          <div className="my-7 border-t" />

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-700">
            Bank Account Info
          </p>

          {bankAccount ? (
            <div className="mt-4 flex min-h-24 items-center justify-between gap-4 rounded-2xl border p-5">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border bg-muted/40">
                  <Landmark className="size-7 text-zinc-950" />
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-bold text-zinc-950">{bankAccount.holderName}</p>
                  <div className="mt-2 flex items-center gap-2 text-base text-slate-600">
                    <span>{isAccountVisible ? bankAccount.accountNumber : bankAccount.maskedNumber}</span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-7 rounded-full"
                      onClick={() => setIsAccountVisible((value) => !value)}
                    >
                      {isAccountVisible ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                      <span className="sr-only">Toggle bank account visibility</span>
                    </Button>
                  </div>
                </div>
              </div>

              <Button type="button" variant="ghost" size="icon" className="size-11 rounded-full" title="Edit bank account">
                <Pencil className="size-5" />
                <span className="sr-only">Edit bank account</span>
              </Button>
            </div>
          ) : (
            <div className="mt-4 min-h-[4.5rem] rounded-2xl border border-dashed p-5 text-center">
              <WalletCards className="mx-auto size-9 text-muted-foreground" />
              <p className="mt-3 font-semibold text-zinc-950">No bank account added</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add a bank account before withdrawing money.
              </p>
              <Button type="button" className="mt-4" onClick={handleAddBankAccount}>
                <PlusCircle className="size-5" /> Add bank account
              </Button>
            </div>
          )}
        </div>

        <div className="flex h-24 flex-col gap-3">
          <Button type="button" className="min-h-0 flex-1 rounded-2xl bg-black text-base font-bold text-white hover:bg-black/90">
            <PlusCircle className="size-5" /> Deposit
          </Button>
          <Button type="button" variant="outline" className="min-h-0 flex-1 rounded-2xl border-2 text-base font-bold">
            <CreditCard className="size-5" /> Withdraw
          </Button>
          {!bankAccount && (
            <Button type="button" variant="outline" className="min-h-0 flex-1 rounded-2xl border-2 text-base font-bold" onClick={handleAddBankAccount}>
              <Landmark className="size-5" /> Add account
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

export default WalletBalanceCard;
