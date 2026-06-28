import { Dialog, DialogContent } from "@/components/ui/dialog";
import { DialogTrigger } from "@/components/ui/dialog";
import { Button } from "./ui/button";
import SignInForm from "./SigninForm";
import SignUpForm from "./SignupForm";
import OtpForm from "./OtpForm";
import useAuthMode from "../zustand/useAuthMode";

const AuthDialog = () => {
  const { mode, setMode, open, setOpen } = useAuthMode();

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { setOpen(isOpen); if (!isOpen) setMode("signIn"); }}>
      <DialogTrigger asChild>
        <Button onClick={() => setOpen(true)}>Sign In</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        {mode === "signIn" && <SignInForm />}
        {mode === "signUp" && <SignUpForm />}
        {mode === "otp" && <OtpForm />}
      </DialogContent>
    </Dialog>
  );
};

export default AuthDialog;
