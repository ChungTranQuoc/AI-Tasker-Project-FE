import WalletBalanceCard from "@/components/wallet/WalletBalanceCard";
import WalletProfileCard from "@/components/wallet/WalletProfileCard";
import WalletTransactionHistory from "@/components/wallet/WalletTransactionHistory";

function WalletDashboard() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-2 py-4">
      <div className="grid gap-6 xl:grid-cols-[28rem_minmax(0,1fr)]">
        <WalletProfileCard />
        <WalletBalanceCard />
      </div>

      <WalletTransactionHistory />
    </div>
  );
}

export default WalletDashboard;
