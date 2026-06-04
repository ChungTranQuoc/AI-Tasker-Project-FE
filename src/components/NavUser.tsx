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
import { clearProfile } from "@/redux/features/profileUserSlice";
import { logout } from "@/redux/features/userSlice";
import { LogOut } from "lucide-react";
import type { ChangeEvent } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

type AvatarDropdownProps = {
  avatarUrl: string;
  onAvatarChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export function AvatarDropdown({
  avatarUrl,
  onAvatarChange,
}: AvatarDropdownProps) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearProfile());
    localStorage.removeItem("accessToken");
    navigate(ROUTES.HOME_PAGE);
  };

  const handleNavigateProfile = () => {

    navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.PROFILE_PAGE}`);
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Avatar className="h-10 w-10">
            <AvatarImage src={avatarUrl} alt="avatar" />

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
          {/* 
          <DropdownMenuItem onSelect={(e) => e.preventDefault()} asChild>
            <label className="flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm">
              Change avatar
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onAvatarChange}
              />
            </label>
          </DropdownMenuItem> */}

          {/* <DropdownMenuItem asChild>
            <label className="flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm">
              Change avatar
              <input
                type="file" //kiểu file
                accept="image/*" // mở máy để chọn ảnh
                className="hidden"
                onChange={onAvatarChange} // chọn ảnh xong onChange
                //khi người dùng ấn nút 
                //input bên con xảy ra onChange
                //onAvaterChange chính là HandleAvatarChange đã được truyền từ cha xuống con ròi,
                // như vậy khi ấn nút của th con thì th cha chạy

              />
            </label>
          </DropdownMenuItem> */}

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