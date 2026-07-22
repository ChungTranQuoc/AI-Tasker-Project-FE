import { UserRound } from "lucide-react";
import { useSelector } from "react-redux";

import { Card } from "@/components/ui/card";
import type { RootState } from "@/redux/store";

function WalletProfileCard() {
  const currentUser = useSelector((state: RootState) => state.currentUser);

  const displayName = currentUser?.fullName || currentUser?.username || "Người dùng";
  const username = currentUser?.username || currentUser?.email || "Chưa có tên người dùng";
  const avatarUrl = currentUser?.avatarUrl;

  return (
    <Card className="flex min-h-56 items-center justify-center rounded-2xl border bg-white px-8 py-10 shadow-none">
      <div className="text-center">
        <div className="relative mx-auto flex size-50 items-center justify-center rounded-full border-4 border-white bg-muted shadow-md ring-1 ring-border">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={displayName}
              className="size-full rounded-full object-cover"
            />
          ) : (
            <UserRound className="size-10 text-muted-foreground" />
          )}
          <span className="absolute bottom-3 right-1 size-6 rounded-full border-2 border-white bg-emerald-500" />
        </div>

        <h2 className="mt-6 text-xl font-bold text-foreground">{displayName}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{username}</p>
      </div>
    </Card>
  );
}

export default WalletProfileCard;
