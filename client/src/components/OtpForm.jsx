import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import useAuthMode from "../zustand/useAuthMode";
import { useEmailVerifyToken } from "../api/authServices";
import toast from "react-hot-toast";

const OtpForm = () => {
  const { email, setMode } = useAuthMode();
  const [otp, setOtp] = useState("");
  const { mutate, isPending } = useEmailVerifyToken();

  const handleVerify = () => {
    if (otp.length !== 6) return toast.error("Enter the 6-digit code");
    mutate({ email, token: otp }, {
      onSuccess: (data) => {
        toast.success(data?.message);
        setMode("signIn");
      },
      onError: (err) => toast.error(err.response?.data?.message || "Invalid OTP"),
    });
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-sm gap-6 mx-auto">
      <div className="space-y-1 text-center">
        <h3 className="text-lg font-semibold">Verify your email</h3>
        <p className="text-sm text-muted-foreground">
          Enter the 6-digit verification code sent to <strong>{email}</strong>
        </p>
      </div>

      <div className="flex flex-col items-center w-full space-y-5">
        <div className="flex gap-2 justify-center">
          {[...Array(6)].map((_, i) => (
            <Input
              key={i}
              maxLength={1}
              className="w-10 h-12 text-center text-lg font-bold"
              value={otp[i] || ""}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/, "");
                const arr = otp.split("");
                arr[i] = val;
                setOtp(arr.join("").slice(0, 6));
                if (val && e.target.nextSibling) e.target.nextSibling.focus();
              }}
            />
          ))}
        </div>

        <Button disabled={isPending} onClick={handleVerify} className="w-full max-w-60">
          {isPending ? <><Spinner /> Verifying…</> : "Verify OTP"}
        </Button>

        <button
          type="button"
          className="text-sm font-medium transition text-primary hover:underline"
          onClick={() => toast("Resend OTP not yet wired to backend")}
        >
          Resend OTP
        </button>
      </div>
    </div>
  );
};

export default OtpForm;
