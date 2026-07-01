import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ROUTES } from "@/models/routePath";
import { clearAuth } from "@/redux/features/authSlice";
import { clearCurrentUser } from "@/redux/features/currentUserSlice";
import type { RootState } from "@/redux/store";

type AvatarDropdownProps = {
  avatarUrl?: string;
};

export function AvatarDropdown({ avatarUrl }: AvatarDropdownProps) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.currentUser);
  const fallback = user?.fullName?.slice(0, 2).toUpperCase() || "AT";

  const handleLogout = () => {
    dispatch(clearAuth());
    dispatch(clearCurrentUser());
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    navigate(ROUTES.HOME_PAGE);
  };

  const handleNavigateProfile = () => {

    const profilePath =
      user?.role === "CLIENT"
        ? `${ROUTES.CLIENT_PAGE}/${ROUTES.PROFILE_PAGE}`
        : `${ROUTES.EXPERT_PAGE}/${ROUTES.PROFILE_PAGE}`;

    navigate(profilePath);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="size-14 rounded-full">
          <Avatar className="size-12 border border-blue-100 bg-blue-50">
            <AvatarImage src={avatarUrl || user?.avatarUrl || ""} alt="avatar" />
            <AvatarFallback className="text-base font-semibold text-blue-700">
              {fallback}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-40" align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={handleNavigateProfile}>
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive" onClick={handleLogout}>
            <LogOut className="size-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
