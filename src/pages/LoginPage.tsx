import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/models/routePath";
import type { User } from "@/models/user";
import { login } from "@/redux/features/userSlice";
import { authLogin } from "@/services/authService";
import type { LoginRequest } from "@/types/auth";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function LoginPage() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const loginMutation = useMutation<User, Error, LoginRequest>({
    mutationFn: authLogin,

    onSuccess: async (data) => {
      const { accessToken, ...user } = data;
      localStorage.setItem("accessToken", accessToken);

      //luu vao redux
      dispatch(login(user));

      //getprofile -> useQuery
      // if (user.role === "CLIENT") {
      //   const profile = await queryClient.fetchQuery({
      //     queryKey: ["client-profile", user.userId],
      //     queryFn: () => getClientProfile(user.userId),
      //   });
      //   dispatch(setProfile(profile));
      // }
      // if (user.role === "EXPERT") {
      //   const profile = await queryClient.fetchQuery({
      //     queryKey: ["expert-profile", user.userId],
      //     queryFn: () => getExpertProfile(user.userId),
      //   });
      //   dispatch(setProfile(profile));
      // }

      toast.success("Login Success");

      navigate(ROUTES.USER_PAGE);
    },

    onError: (error: any) => {
      toast.error(error.response.data.message || "Login Field");
    },

    // isLoading:
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const username = formData.get("username");
    const password = formData.get("password");

    const loginRequest: LoginRequest = {
      username: username as string,
      password: password as string,
    };
    loginMutation.mutate(loginRequest);
  };

  return (
    <div className="flex justify-center items-center px-12 flex-col ">
      <form
        onSubmit={handleSubmit}
        className="w-full space-y-6 flex justify-center items-center flex-col gap-2"
      >
        <Field>
          <FieldLabel>Username</FieldLabel>
          <Input
            name="username"
            size={300}
            className="h-14.5 rounded-full border border-background bg-white px-8 text-base text-foreground shadow-sm placeholder:text-[#b7b7b7] focus-visible:border-primary focus-visible:ring-0"
            type="text"
            placeholder="Enter your username"
          />
        </Field>

        <Field>
          <FieldLabel>Password</FieldLabel>
          <Input
            name="password"
            size={300}
            className="h-14.5 rounded-full border border-background bg-white px-8 text-base text-foreground shadow-sm placeholder:text-[#b7b7b7] focus-visible:border-primary focus-visible:ring-0"
            type="password"
            placeholder="Enter your password"
          />
        </Field>
        <Button
          type="submit"
          className="h-14.5 w-full rounded-2xl bg-primary text-base font-medium text-white shadow-md "
        >
          Login
        </Button>
      </form>
    </div>
  );
}

export default LoginPage;
