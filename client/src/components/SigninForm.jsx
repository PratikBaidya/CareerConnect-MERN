import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/seperator";
import { Spinner } from "@/components/ui/spinner";
import useAuthMode from "../zustand/useAuthMode";
import useAuthStore from "../zustand/useAuth";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginValidationSchema } from "./validation/validation";
import { useLoginUser } from "../api/authServices";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import GoogleLoginButton from "./GoogleLoginButton";

const SignInForm = () => {
  const { setMode, setOpen } = useAuthMode();
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(loginValidationSchema),
  });
  const { mutate, isPending } = useLoginUser();

  const handleLogin = (data) => {
    mutate(data, {
      onSuccess: (res) => {
        toast.success(res?.message);
        setUser(res.user);
        setOpen(false);
        if (res.user.role === "admin") navigate("/dashboard/main");
        else if (res.user.user_type === "seeker") navigate("/seeker/dashboard");
        else navigate("/employer/dashboard");
      },
      onError: (err) => toast.error(err.response?.data?.message || "Login failed"),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-medium leading-snug">Login to your account</h3>
        <p className="text-sm text-muted-foreground">Enter your credentials to continue</p>
      </div>

      <form onSubmit={handleSubmit(handleLogin)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="username">Username or Email</Label>
          <Input {...register("username")} id="username" placeholder="eg: johndoe" error={errors?.username?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input {...register("password")} id="password" type="password" placeholder="••••••••" error={errors?.password?.message} />
        </div>
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Spinner /> Signing in…</> : "Sign In"}
        </Button>
      </form>

      <div className="flex items-center gap-4">
        <Separator className="flex-1" />
        <span className="text-sm text-muted-foreground">or continue with</span>
        <Separator className="flex-1" />
      </div>

      <GoogleLoginButton />

      <p className="text-sm text-muted-foreground">
        Don't have an account?{" "}
        <span onClick={() => setMode("signUp")} className="cursor-pointer text-primary underline">Sign Up</span>
      </p>
    </div>
  );
};

export default SignInForm;
