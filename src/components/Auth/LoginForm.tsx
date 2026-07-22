import type React from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";

import AppLogo from "@/components/AppLogo";
import ForgotPasswordDialog from "@/components/Auth/ForgotPasswordDialog";
import GoogleAuthButton from "@/components/Auth/GoogleAuthButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROUTES } from "@/models/routePath";
import { setAuth } from "@/redux/features/authSlice";
import { setCurrentUser } from "@/redux/features/currentUserSlice";
import { authLogin } from "@/services/authService";
import type { AuthenticationResponse, LoginRequest } from "@/types/auth";
import { setAuthTokens } from "@/utils/authSession";
import { getDashboardRouteForRole } from "@/utils/dashboardRoutes";

function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  const loginMutation = useMutation<AuthenticationResponse, Error, LoginRequest>({
    mutationFn: authLogin,
    onSuccess: (data) => {
      if (!data?.auth?.accessToken || !data.currentUser?.role) {
        toast.error("Phản hồi đăng nhập không hợp lệ");
        return;
      }

      setAuthTokens(data.auth.accessToken, data.auth.refreshToken);
      dispatch(setAuth(data.auth));
      dispatch(setCurrentUser(data.currentUser));
      toast.success("Đăng nhập thành công");

      navigate(getDashboardRouteForRole(data.currentUser.role));
    },
    onError: (error) => {
      const message = isAxiosError<{ messages?: string }>(error)
        ? error.response?.data?.messages
        : error.message;

      toast.error(message || "Đăng nhập thất bại");
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const loginRequest: LoginRequest = {
      username: String(formData.get("username") || "").trim(),
      password: String(formData.get("password") || ""),
    };

    loginMutation.mutate(loginRequest);
  };

  return (
    <>
    <Card className="w-full max-w-[520px]">
      <CardHeader className="items-center text-center">
        <AppLogo
          className="mb-4"
          iconClassName="size-12"
          textClassName="text-3xl"
        />
        <CardTitle className="text-2xl">Chào mừng bạn trở lại</CardTitle>
        <p className="text-sm text-muted-foreground">
          Đăng nhập để tiếp tục quản lý các dự án AI của bạn.
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Field>
            <FieldLabel>Tên người dùng</FieldLabel>
            <Input
              name="username"
              type="text"
              placeholder="Nhập tên người dùng"
              autoComplete="username"
            />
          </Field>

          <Field>
            <FieldLabel>Mật khẩu</FieldLabel>
            <div className="relative">
              <Input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Nhập mật khẩu"
                autoComplete="current-password"
                className="pr-10"
              />

              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-1 top-1/2 -translate-y-1/2"
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
                <span className="sr-only">Ẩn hoặc hiện mật khẩu</span>
              </Button>
            </div>
          </Field>

          <div className="flex items-center justify-between gap-3 text-sm">
            <Label className="flex items-center gap-2 text-muted-foreground">
              <Checkbox name="remember" />
              Ghi nhớ đăng nhập
            </Label>

            <Button
              type="button"
              variant="link"
              className="h-auto p-0"
              onClick={() => setForgotPasswordOpen(true)}
            >
              Quên mật khẩu?
            </Button>
          </div>

          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="h-11 w-full"
          >
            {loginMutation.isPending ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>

          <div className="flex items-center gap-3 text-xs uppercase text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            hoặc
            <span className="h-px flex-1 bg-border" />
          </div>

          <GoogleAuthButton intent="login" label="Đăng nhập bằng Google" />

          <p className="text-center text-sm text-muted-foreground">
            Bạn chưa có tài khoản?{" "}
            <Button asChild variant="link" className="h-auto p-0 font-semibold">
              <Link to={`${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`}>
                Đăng ký
              </Link>
            </Button>
          </p>
        </form>
      </CardContent>

    </Card>
    <ForgotPasswordDialog
      open={forgotPasswordOpen}
      onOpenChange={setForgotPasswordOpen}
    />
    </>
  );
}

export default LoginForm;
