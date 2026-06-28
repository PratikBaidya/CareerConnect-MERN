import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, UserSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { useSelectRole } from "../../api/authServices";
import useAuthStore from "../../zustand/useAuth";
import toast from "react-hot-toast";

const ROLES = [
  {
    value: "seeker",
    title: "I'm looking for a job",
    desc: "Browse listings, apply to roles, and track your applications.",
    icon: UserSearch,
  },
  {
    value: "employer",
    title: "I'm hiring",
    desc: "Post job openings and manage applicants from candidates.",
    icon: Briefcase,
  },
];

const ChooseRolePage = () => {
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();
  const { setUser } = useAuthStore();
  const { mutate, isPending } = useSelectRole();

  const handleContinue = () => {
    if (!selected) return toast.error("Please select an option to continue");
    mutate({ user_type: selected }, {
      onSuccess: (res) => {
        setUser(res.user);
        toast.success("Welcome to CareerConnect!");
        navigate(selected === "seeker" ? "/seeker/dashboard" : "/employer/dashboard");
      },
      onError: (err) => toast.error(err.response?.data?.message || "Something went wrong"),
    });
  };

  return (
    <MaxWidthContainer className="min-h-screen flex items-center justify-center py-16">
      <div className="max-w-xl w-full space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold text-foreground">One last step</h1>
          <p className="text-muted-foreground">Tell us why you're joining CareerConnect</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ROLES.map((r) => (
            <button
              key={r.value}
              onClick={() => setSelected(r.value)}
              className={`border rounded-xl p-6 text-left space-y-3 transition-all ${
                selected === r.value
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-border hover:border-primary/40"
              }`}
            >
              <div className="size-11 rounded-lg bg-primary/10 flex items-center justify-center">
                <r.icon className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{r.title}</h3>
              <p className="text-sm text-muted-foreground">{r.desc}</p>
            </button>
          ))}
        </div>

        <Button size="lg" className="w-full" disabled={!selected || isPending} onClick={handleContinue}>
          {isPending ? <><Spinner /> Saving…</> : "Continue"}
        </Button>
      </div>
    </MaxWidthContainer>
  );
};

export default ChooseRolePage;
