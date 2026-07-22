import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  clearStoredGoogleAuthIntent,
  getStoredGoogleAuthIntent,
  isGoogleAuthIntent,
  type GoogleAuthIntent,
} from "@/components/Auth/googleAuth.constants";
import { supabase } from "@/configs/supabase";
import { ROUTES } from "@/models/routePath";
import { setAuth } from "@/redux/features/authSlice";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import {
  GOOGLE_REGISTER_PROFILE_KEY,
  googleLoginApi,
  type GoogleRegisterProfile,
} from "@/services/googleAuthApi";
import { setAuthTokens } from "@/utils/authSession";
import { getDashboardRouteForRole } from "@/utils/dashboardRoutes";

const getRegisterRole = (intent: GoogleAuthIntent) =>
  intent === "register-expert" ? "EXPERT" : "CLIENT";

const getIntentFromCallbackUrl = () => {
  const intent = new URLSearchParams(window.location.search).get("intent");
  return isGoogleAuthIntent(intent) ? intent : null;
};

let isCallbackHandling = false;

export const GoogleCallback = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const hasHandledAuthRef = useRef(false);

  useEffect(() => {
    if (hasHandledAuthRef.current) return;
    hasHandledAuthRef.current = true;

    if (isCallbackHandling) return;
    isCallbackHandling = true;

    const handleAuth = async () => {
      try {
        const intent = getIntentFromCallbackUrl() ?? getStoredGoogleAuthIntent();
        const { data, error } = await supabase.auth.getSession();

        if (error || !data.session?.access_token) {
          toast.error(error?.message || "Không thể xác minh tài khoản Google");
          clearStoredGoogleAuthIntent();
          navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`, {
            replace: true,
          });
          return;
        }

        const accessToken = data.session.access_token;
        const profile: GoogleRegisterProfile = {
          accessToken,
          email: data.session.user.email ?? "",
          fullName:
            (data.session.user.user_metadata?.full_name as
              | string
              | undefined) ??
            (data.session.user.user_metadata?.name as string | undefined) ??
            "",
          avatarUrl:
            (data.session.user.user_metadata?.avatar_url as
              | string
              | undefined) ?? null,
          intent: intent ?? "login",
        };

        if (
          window.opener &&
          (intent === "register-client" || intent === "register-expert")
        ) {
          window.opener.postMessage(
            { type: "google-register-profile", profile },
            window.location.origin,
          );
          clearStoredGoogleAuthIntent();
          window.close();
          return;
        }

        if (intent === "register-client" || intent === "register-expert") {
          window.sessionStorage.setItem(
            GOOGLE_REGISTER_PROFILE_KEY,
            JSON.stringify(profile),
          );
          clearStoredGoogleAuthIntent();
          navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.FORM_FIELD}`, {
            replace: true,
            state: { role: getRegisterRole(intent), fromGoogle: true },
          });
          return;
        }

        const loginResponse = await googleLoginApi({ accessToken });

        if (
          !loginResponse?.auth?.accessToken ||
          !loginResponse.currentUser?.role
        ) {
          toast.error("Phản hồi đăng nhập Google không hợp lệ");
          navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.LOGIN_PAGE}`, {
            replace: true,
          });
          return;
        }

        setAuthTokens(
          loginResponse.auth.accessToken,
          loginResponse.auth.refreshToken,
        );
        dispatch(setAuth(loginResponse.auth));
        dispatch(setCurrentUser(loginResponse.currentUser));
        clearStoredGoogleAuthIntent();
        toast.success("Đăng nhập thành công");
        navigate(getDashboardRouteForRole(loginResponse.currentUser.role), {
          replace: true,
        });
      } catch {
        clearStoredGoogleAuthIntent();
        toast.error("Tài khoản Google chưa tồn tại. Vui lòng đăng ký trước.");
        navigate(`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`, {
          replace: true,
        });
      } finally {
        isCallbackHandling = false;
      }
    };

    void handleAuth();
  }, [dispatch, navigate]);

  return (
    <div className="flex h-screen flex-col items-center justify-center text-center">
      <p className="text-lg font-medium text-[var(--primary-color)]">
        Đang xử lý tài khoản Google...
      </p>
    </div>
  );
};
