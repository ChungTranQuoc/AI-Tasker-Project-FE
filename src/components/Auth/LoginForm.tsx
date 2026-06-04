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

  const [rememberMe, setRememberMe] = useState<boolean>(() => {
    return localStorage.getItem("rememberMe") === "true";
  });

  const rememberedUsername = localStorage.getItem("rememberedUsername") || "";
  const rememberedPassword = localStorage.getItem("rememberedPassword") || "";

  const loginMutation = useMutation<User, Error, LoginRequest>({
    mutationFn: authLogin,

    onSuccess: (data, variables) => {
      const { accessToken, ...user } = data;

      localStorage.setItem("accessToken", accessToken);
      dispatch(login(user));

      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
        localStorage.setItem("rememberedUsername", variables.username);
        localStorage.setItem("rememberedPassword", variables.password);
      } else {
        localStorage.removeItem("rememberMe");
        localStorage.removeItem("rememberedUsername");
        localStorage.removeItem("rememberedPassword");
      }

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
      className="w-full max-w-[680px] rounded-[24px] bg-white px-10 py-10 shadow-sm bg-red-500"
    >
      {/* Logo and Title */}
      <div className="mb-7 flex flex-col items-center justify-center gap-2">
        <svg
          className="h-20 w-20 text-zinc-950"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L2 22h4.5l5.5-11 5.5 11H22L12 2zm0 6l3.5 7h-7L12 8z" />
        </svg>

        <span className="text-[34px] font-extrabold leading-none tracking-tight text-zinc-950">
          AITasker
        </span>
      </div>

      {/* Welcome Message */}
      <div className="mb-8 text-center">
        <h1 className="text-[24px] font-bold tracking-wide text-[#333333]">
          Welcome back!
        </h1>
        <p className="mt-2 text-[17px] font-medium text-[#555555]">
          Please enter your details
        </p>
      </div>

      {/* Form Fields */}
      <div className="w-full space-y-6">
        <Field className="w-full">
          <FieldLabel className="mb-1 text-[17px] font-bold text-[#333333]">
            Email
          </FieldLabel>

          <Input
            name="username"
            type="text"
            defaultValue={rememberedUsername}
            placeholder="lmquang622005@gmail.com"
            className="h-10 w-full rounded-none border-0 border-b border-[#555555] bg-transparent px-0 pb-1 text-[17px] text-[#333333] shadow-none placeholder:text-[#555555] focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </Field>

        <Field className="w-full">
          <FieldLabel className="mb-1 text-[17px] font-bold text-[#333333]">
            Password
          </FieldLabel>

          <div className="relative w-full">
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              defaultValue={rememberedPassword}
              placeholder="Enter your password"
              className="h-10 w-full rounded-none border-0 border-b border-[#555555] bg-transparent px-0 pb-1 pr-10 text-[17px] text-[#333333] shadow-none placeholder:text-[#555555] focus-visible:ring-0 focus-visible:ring-offset-0"
            />

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-1/2 h-8 w-8 -translate-y-1/2 p-0 text-[#333333] hover:bg-transparent hover:text-black"
            >
              {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
            </Button>
          </div>
        </Field>

        {/* Remember Me and Forget Password */}
        <div className="-mt-2 flex w-full items-center justify-between text-[13px] leading-none">
          <label className="flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-[#555555]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-3.5 w-3.5 accent-black"
            />
            Remember me please!!!!!
          </label>

          <button
            type="button"
            className="whitespace-nowrap text-[13px] text-[#9a9a9a] transition hover:text-black"
          >
            Forget password?
          </button>
        </div>

        {/* Login Button */}
        <Button
          type="submit"
          disabled={loginMutation.isPending}
          className="h-[56px] w-full rounded-lg bg-black text-[17px] font-bold text-white shadow-none transition hover:bg-[#222222]"
        >
          {loginMutation.isPending ? "Logging in..." : "Log in"}
        </Button>

        <Button
          type="button"
          onClick={handleGoogleLogin}
          className="flex h-[56px] w-full items-center justify-center gap-3 rounded-lg bg-[#eeeeee] text-[17px] font-bold text-[#333333] shadow-none transition hover:bg-[#e2e2e2]"
        >
          <span className="text-2xl font-bold text-red-500">G</span>
          Log in with Google
        </Button>

        <Button type="button" onClick={handleGithubLogin} className="hidden">
          GitHub
        </Button>
      </div>

      <p className="mt-14 text-center text-[15px] text-[#555555]">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={() => navigate("/auth/register")}
          className="font-bold text-black transition hover:underline"
        >
          Sign Up
        </button>
      </p>
    </form>
  );
}

export default LoginForm;
