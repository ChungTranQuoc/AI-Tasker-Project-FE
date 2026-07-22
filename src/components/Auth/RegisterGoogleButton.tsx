import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { supabase } from "@/configs/supabase";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/models/routePath";
import type { GoogleRegisterProfile } from "@/services/googleAuthApi";

type RegisterGoogleIntent = "register-client" | "register-expert";

type RegisterGoogleButtonProps = {
  className?: string;
  intent: RegisterGoogleIntent;
  connected?: boolean;
  onProfile: (profile: GoogleRegisterProfile) => void;
};

type GoogleRegisterMessage = {
  type: "google-register-profile";
  profile: GoogleRegisterProfile;
};

const getCallbackUrl = (intent: RegisterGoogleIntent) => {
  const url = new URL(
    `${ROUTES.AUTH_PAGE}/${ROUTES.GOOGLE_CALLBACK}`,
    window.location.origin,
  );
  url.searchParams.set("intent", intent);
  return url.toString();
};

function GoogleMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-4", className)}>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}

function RegisterGoogleButton({
  className,
  intent,
  connected = false,
  onProfile,
}: RegisterGoogleButtonProps) {
  const [isOpening, setIsOpening] = useState(false);
  const popupRef = useRef<Window | null>(null);
  const closePollRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (closePollRef.current !== null) {
        window.clearInterval(closePollRef.current);
      }
    },
    [],
  );

  const handleGoogleAuth = async () => {
    const popup = window.open(
      "about:blank",
      "google-register-oauth",
      "popup=yes,width=520,height=680",
    );

    if (!popup) {
      toast.error("Vui lòng cho phép cửa sổ bật lên để kết nối tài khoản Google.");
      return;
    }

    popupRef.current = popup;
    setIsOpening(true);

    let handled = false;
    const cleanup = () => {
      window.removeEventListener("message", handleMessage);
      if (closePollRef.current !== null) {
        window.clearInterval(closePollRef.current);
        closePollRef.current = null;
      }
      setIsOpening(false);
    };
    const handleMessage = (event: MessageEvent<GoogleRegisterMessage>) => {
      if (
        handled ||
        event.origin !== window.location.origin ||
        event.source !== popupRef.current ||
        event.data?.type !== "google-register-profile" ||
        event.data.profile.intent !== intent
      ) {
        return;
      }

      handled = true;
      onProfile(event.data.profile);
      cleanup();
    };

    window.addEventListener("message", handleMessage);
    closePollRef.current = window.setInterval(() => {
      if (popup.closed) cleanup();
    }, 500);

    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: getCallbackUrl(intent),
          skipBrowserRedirect: true,
        },
      });

      if (error || !data.url) {
        throw error ?? new Error("Thiếu URL xác thực Google");
      }
      popup.location.replace(data.url);
    } catch (error) {
      popup.close();
      cleanup();
      toast.error(
        error instanceof Error
          ? error.message
          : "Không thể bắt đầu đăng nhập bằng Google",
      );
    }
  };

  const label = connected
    ? "Sử dụng tài khoản Google khác"
    : "Kết nối tài khoản Google";

  return (
    <Button
      type="button"
      variant="outline"
      title={label}
      aria-label={label}
      disabled={isOpening}
      onClick={handleGoogleAuth}
      className={cn(
        "h-9 w-full gap-2 rounded-md border-input bg-white text-xs font-semibold text-foreground shadow-none hover:bg-muted",
        className,
      )}
    >
      <GoogleMark />
      <span>{isOpening ? "Đang mở Google..." : label}</span>
    </Button>
  );
}

export default RegisterGoogleButton;
