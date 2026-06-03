import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/models/routePath";
import type { User } from "@/models/user";
import { login } from "@/redux/features/userSlice";
import { authLogin } from "@/services/authService";
import type { LoginRequest } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";

import type React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation<User, Error, LoginRequest>({
    mutationFn: authLogin,

    onSuccess: (data) => {
      const { accessToken, ...user } = data;

      localStorage.setItem("accessToken", accessToken);
      dispatch(login(user));

      toast.success("Login Success");
      if(user.role === "CLIENT"){
           navigate(`${ROUTES.CLIENT_PAGE}/${ROUTES.DASHBOARD_PAGE}`);
      }else{
        navigate(`${ROUTES.EXPERT_PAGE}/${ROUTES.DASHBOARD_PAGE}`);
      }
    },

    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Login Failed");
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const loginRequest: LoginRequest = {
      username: formData.get("username") as string,
      password: formData.get("password") as string,
    };

    loginMutation.mutate(loginRequest);
  };

  const handleGoogleLogin = () => {
    console.log("Login with Google");
  };

  const handleGithubLogin = () => {
    console.log("Login with GitHub");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[560px] rounded-2xl border border-gray-200 bg-[#F7F4EE] px-10 py-10 shadow-sm"
    >
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-[#10251d]">
          Login
        </h1>
        <p className="mt-2 text-sm text-gray-500">Welcome back to AITasker</p>
      </div>

      <div className="space-y-5">
        <Field>
          <FieldLabel className="text-sm font-semibold text-[#10251d]">
            Username
          </FieldLabel>
          <Input
            name="username"
            className="h-12 rounded-xl border border-gray-200 bg-white px-4 text-sm shadow-sm placeholder:text-gray-400 focus-visible:border-[#123C2F] focus-visible:ring-0"
            type="text"
            placeholder="Enter your username"
          />
        </Field>

        <Field>
          <FieldLabel className="text-sm font-semibold text-[#10251d]">
            Password
          </FieldLabel>

          <div className="relative">
            <Input
              name="password"
              className="h-12 rounded-xl border border-gray-200 bg-white px-4 pr-12 text-sm shadow-sm placeholder:text-gray-400 focus-visible:border-[#123C2F] focus-visible:ring-0"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
            />

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 text-gray-500 hover:text-black"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </Button>
          </div>
        </Field>

        <Button
          type="submit"
          className="mt-2 h-12 w-full rounded-xl bg-[#123C2F] text-sm font-semibold text-white shadow-sm hover:bg-[#0d2d23]"
        >
          Login
        </Button>
      </div>

      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium text-gray-400">OR</span>
        <div className="h-px flex-1 bg-gray-200" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={handleGoogleLogin}
          className="h-12 rounded-xl border-gray-200 bg-white text-sm font-semibold hover:bg-gray-50"
        >
          <span className="mr-2 text-base font-bold text-red-500">G</span>
          Google
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={handleGithubLogin}
          className="h-12 rounded-xl border-gray-200 bg-white text-sm font-semibold hover:bg-gray-50"
        >
          <span className="mr-2 text-base">●</span>
          GitHub
        </Button>
      </div>
    </form>
  );
}

export default LoginForm;
