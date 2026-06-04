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
import type { User } from "@/models/user";
import { clearProfile } from "@/redux/features/profileUserSlice";
import { logout } from "@/redux/features/userSlice";
import type { RootState } from "@/redux/store";
import { LogOut } from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

type AvatarDropdownProps = {
  avatarUrl?: string;
};

export function AvatarDropdown({
  avatarUrl,
}: AvatarDropdownProps) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state: RootState) => state.user as User | null);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearProfile());
    localStorage.removeItem("accessToken");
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
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={avatarUrl ?? ""}
              alt="avatar"
            />
            {/* src={avatarUrl ?? user?.avatarUrl ?? ""} alt="avatar" /> */}
            {/* <img
              src={avatarUrl}
              alt="avatar"
              className="h-10 w-10 rounded-full"
            /> */}
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={handleNavigateProfile}>
            Profile
          </DropdownMenuItem>

          <DropdownMenuItem>Settings</DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem variant="destructive" onClick={handleLogout}>
            <LogOut size={18} />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
