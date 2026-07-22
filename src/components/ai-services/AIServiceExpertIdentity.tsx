import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Link, useLocation } from "react-router-dom";

function getInitials(name?: string | null) {
  const words = name?.trim().split(/\s+/).filter(Boolean) ?? [];
  if (words.length === 0) return "?";

  return words
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

type AIServiceExpertIdentityProps = {
  expertProfileId?: number;
  expertName?: string | null;
  expertAvatarUrl?: string | null;
};

function AIServiceExpertIdentity({
  expertProfileId,
  expertName,
  expertAvatarUrl,
}: AIServiceExpertIdentityProps) {
  const location = useLocation();
  const displayName = expertName?.trim() || "Không có thông tin chuyên gia";
  const content = (
    <>
      <Avatar className="size-6 border border-background shadow-sm ring-primary/40 transition-all group-hover:ring-2 group-focus-visible:ring-2">
        <AvatarImage
          src={expertAvatarUrl?.trim() || ""}
          alt={`Ảnh đại diện của ${displayName}`}
        />
        <AvatarFallback className="bg-primary/10 text-[9px] font-black text-primary">
          {getInitials(expertName)}
        </AvatarFallback>
      </Avatar>

      <div className="min-w-0">
        <p className="text-[7px] font-bold uppercase leading-none text-muted-foreground">
          Chuyên gia
        </p>
        <p className="mt-0.5 truncate text-[10px] font-bold leading-3 text-foreground transition-colors group-hover:text-primary group-focus-visible:text-primary">
          {displayName}
        </p>
      </div>
    </>
  );

  if (!expertProfileId || expertProfileId <= 0) {
    return (
      <div className="mb-2 flex min-w-0 items-center gap-1.5">{content}</div>
    );
  }

  const dashboardBasePath = location.pathname.startsWith("/expert/")
    ? "/expert"
    : "/client";

  return (
    <Link
      to={`${dashboardBasePath}/experts/${expertProfileId}`}
      state={{
        expertIdentity: {
          expertProfileId,
          expertName,
          expertAvatarUrl,
        },
      }}
      className="group -mx-1 mb-2 flex min-w-0 items-center gap-1.5 rounded px-1 py-0.5 outline-none transition-colors hover:bg-primary/5 focus-visible:bg-primary/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
      aria-label={`Xem hồ sơ của ${displayName}`}
    >
      {content}
    </Link>
  );
}

export default AIServiceExpertIdentity;
