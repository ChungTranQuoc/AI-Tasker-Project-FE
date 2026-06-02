import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search } from "lucide-react";
import { useSelector } from "react-redux";
import type { User } from "@/models/user";
import { AvatarDropdown } from "../NavUser";
import { useNavigate } from "react-router-dom";
import { uploadAvatar } from "@/services/uploadAvatar";
import { useEffect, useState } from "react";

function DashboardTopbar() {

    const userInfo = useSelector((state: { user: User | null }) => state.user);
     const [avatarUrl, setAvatarUrl] = useState(userInfo?.avatarUrl ?? "");

    const navigate = useNavigate();

  // useEffect(() => {
  //   console.log("avatarUrl changed:", avatarUrl);
  // }, [avatarUrl]);

      async function handleAvatarChange(
        e: React.ChangeEvent<HTMLInputElement>,
      ) {
         try {
           const file = e.target.files?.[0]; //Lấy file đầu tiên user vừa chọn. Nếu user chọn nhiều file thì chỉ lấy file đầu tiên, nếu không chọn file nào thì trả về undefined.
           if (!file) return; //Nếu user không chọn ảnh hoặc bấm cancel thì dừng hàm.

           console.log("Selected file:", file);

           const url = await uploadAvatar(file);
           //Gọi hàm upload ảnh lên Supabase.
           //await nghĩa là chờ upload xong.
           //Hàm uploadAvatar(file) sẽ trả về URL ảnh,
           //Cập nhật state avatarUrl.
           //đưa file về supabase storage và trả về lại đúng đường dẫn

           

           console.log("Uploaded avatar URL:", url);
           setAvatarUrl(url); // truyền lại url set re-render lại
         } catch (error) {
           console.error("Upload avatar error:", error);
         }
      }


  return (
    // thanh search và thông báo ở trên cùng của dashboard, có thể dùng lại cho các layout khác nếu cần thiết
    <header className="sticky top-0 z-50 flex h-[70px] items-center justify-between border-b bg-white px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger />

        <div className="flex h-11 w-[360px] items-center gap-3 rounded-full border px-4">
          <Search size={18} className="text-zinc-500" />
          <input
            className="w-full bg-transparent text-sm outline-none"
            placeholder="Search  di tui tim kiem cho"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Bell size={20} />
        <div className="flex items-center gap-5 px-2">
          
          <AvatarDropdown
            avatarUrl={avatarUrl}
            onAvatarChange={handleAvatarChange} // nhận file
          />

          {/* <div className="min-w-0 flex-1 text-left leading-tight">
                   <span className="block truncate text-base font-semibold">
                     {userInfo?.fullName}
                     
                   </span>
                   <span className="block truncate text-sm text-muted-foreground">
                     {userInfo?.email}
                   </span>
                 </div> */}
        </div>
      </div>
    </header>
  );  
}

export default DashboardTopbar;
