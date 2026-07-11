import { useState } from "react";
import { toast } from "react-toastify";

import { GOOGLE_AUTH_INTENT_KEY } from "@/components/Auth/googleAuth.constants";
import { Button } from "@/components/ui/button";
import { supabase } from "@/configs/supabase";
import { ROUTES } from "@/models/routePath";

type RegisterGoogleIntent = "register-client" | "register-expert";

type RegisterGoogleButtonProps = {
  intent: RegisterGoogleIntent;
  beforeRedirect?: () => void;
  connected?: boolean;
};

const getCallbackUrl = () =>
  `${window.location.origin}${ROUTES.AUTH_PAGE}/${ROUTES.GOOGLE_CALLBACK}`;

function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 0 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
    </svg>
  );
}

function RegisterGoogleButton({
  intent,
  beforeRedirect,
  connected = false,
}: RegisterGoogleButtonProps) {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleGoogleAuth = async () => {
    try {
      setIsRedirecting(true);
      beforeRedirect?.();
      window.sessionStorage.setItem(GOOGLE_AUTH_INTENT_KEY, intent);

      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: getCallbackUrl() },
      });

      if (error) {
        window.sessionStorage.removeItem(GOOGLE_AUTH_INTENT_KEY);
        toast.error(error.message || "Unable to start Google sign in");
        setIsRedirecting(false);
      }
    } catch (error) {
      window.sessionStorage.removeItem(GOOGLE_AUTH_INTENT_KEY);
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to start Google sign in",
      );
      setIsRedirecting(false);
    }
  };

  const label = connected
    ? "Use a different Google account"
    : "Connect Google account";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      title={label}
      aria-label={label}
      disabled={isRedirecting}
      onClick={handleGoogleAuth}
      className="size-12 shrink-0 rounded-full border border-[#777] bg-white p-2 shadow-none hover:bg-[#F8F8F8]"
    >
      <GoogleMark />
    </Button>
  );
}

export default RegisterGoogleButton;
