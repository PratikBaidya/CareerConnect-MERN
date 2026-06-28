import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/seperator";
import { Spinner } from "@/components/ui/spinner";
import useAuthMode from "../zustand/useAuthMode";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerValidationSchema } from "./validation/validation";
import { useRegisterUser } from "../api/authServices";
import toast from "react-hot-toast";
import GoogleLoginButton from "./GoogleLoginButton";

const JOB_TYPES = [
  { value: "seeker", label: "Job Seeker – I'm looking for work" },
  { value: "employer", label: "Employer – I'm hiring" },
];

const SignUpForm = () => {
  const { setMode, setEmail } = useAuthMode();
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: yupResolver(registerValidationSchema),
  });
  const { mutate, isPending } = useRegisterUser();

  const handleRegister = (data) => {
    const { cpassword, ...payload } = data;
    mutate(payload, {
      onSuccess: (res) => {
        toast.success(res?.message);
        setEmail(res.email);
        setMode("otp");
      },
      onError: (err) => toast.error(err.response?.data?.message || "Registration failed"),
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-medium leading-snug">Create an account</h3>
        <p className="text-sm text-muted-foreground">Fill in your details to get started</p>
      </div>

      <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label>First Name</Label>
            <Input {...register("first_name")} placeholder="John" error={errors?.first_name?.message} />
          </div>
          <div className="space-y-2">
            <Label>Last Name</Label>
            <Input {...register("last_name")} placeholder="Doe" error={errors?.last_name?.message} />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Username</Label>
          <Input {...register("username")} placeholder="johndoe" error={errors?.username?.message} />
        </div>
        <div className="space-y-2">
          <Label>Email</Label>
          <Input {...register("email")} type="email" placeholder="john@example.com" error={errors?.email?.message} />
        </div>
        <div className="space-y-2">
          <Label>Phone (optional)</Label>
          <Input {...register("phone")} placeholder="+1 234 567 8900" error={errors?.phone?.message} />
        </div>
        <div className="space-y-2">
          <Label>I am a…</Label>
          <div className="flex gap-4">
            {JOB_TYPES.map((t) => (
              <label key={t.value} className="flex items-center gap-2 cursor-pointer text-sm">
                <input type="radio" value={t.value} {...register("user_type")} className="accent-primary" />
                {t.label}
              </label>
            ))}
          </div>
          {errors?.user_type && <p className="text-sm text-destructive">{errors.user_type.message}</p>}
        </div>
        <div className="space-y-2">
          <Label>Password</Label>
          <Input {...register("password")} type="password" placeholder="••••••••" error={errors?.password?.message} />
        </div>
        <div className="space-y-2">
          <Label>Confirm Password</Label>
          <Input {...register("cpassword")} type="password" placeholder="••••••••" error={errors?.cpassword?.message} />
        </div>
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Spinner /> Creating account…</> : "Sign Up"}
        </Button>
      </form>

      <div className="flex items-center gap-4">
        <Separator className="flex-1" />
        <span className="text-sm text-muted-foreground">or continue with</span>
        <Separator className="flex-1" />
      </div>

      <GoogleLoginButton />

      <p className="text-sm text-muted-foreground">
        Already have an account?{" "}
        <span onClick={() => setMode("signIn")} className="cursor-pointer text-primary underline">Sign In</span>
      </p>
    </div>
  );
};

export default SignUpForm;
