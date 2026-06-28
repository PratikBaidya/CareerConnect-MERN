import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ChevronLeft, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { Spinner } from "@/components/ui/spinner";
import { useJob, useApplyJob } from "../../api/jobServices";
import { applicationValidationSchema } from "../validation/validation";
import useAuthStore from "../../zustand/useAuth";
import toast from "react-hot-toast";

const ApplyJobPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { data } = useJob(id);
  const { mutate, isPending } = useApplyJob();
  const job = data?.job;

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(applicationValidationSchema),
    defaultValues: { contact_email: user?.email || "" },
  });

  const onSubmit = (data) => {
    mutate({ jobId: id, data: { ...data, resume: data.resume[0] } }, {
      onSuccess: () => { toast.success("Application submitted!"); navigate("/seeker/dashboard"); },
      onError: (err) => toast.error(err.response?.data?.message || "Failed to apply"),
    });
  };

  const isClosed = job?.is_filled || (job?.deadline && new Date() > new Date(job.deadline));

  if (job && isClosed) {
    return (
      <MaxWidthContainer className="py-16 text-center max-w-lg">
        <h1 className="text-xl font-bold text-foreground mb-2">
          {job.is_filled ? "This position has already been filled" : "Applications for this job have closed"}
        </h1>
        <p className="text-muted-foreground mb-6">Check out other open roles that might be a great fit for you.</p>
        <Button onClick={() => navigate("/jobs")}>Browse Other Jobs</Button>
      </MaxWidthContainer>
    );
  }

  return (
    <MaxWidthContainer className="py-8 max-w-3xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ChevronLeft className="size-4" /> Back to job
      </button>

      {job && (
        <div className="flex items-center gap-3 mb-6 p-4 bg-muted/50 rounded-xl border border-border">
          <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Briefcase className="size-5 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">{job.title}</h2>
            <p className="text-sm text-muted-foreground">{job.company_name} · {job.location}</p>
          </div>
        </div>
      )}

      <div className="border border-border rounded-xl p-6">
        <h1 className="text-xl font-bold text-foreground mb-6">Submit Your Application</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="space-y-2">
            <Label>Contact Email *</Label>
            <Input {...register("contact_email")} type="email" placeholder="your@email.com" error={errors?.contact_email?.message} />
          </div>
          <div className="space-y-2">
            <Label>Contact Phone *</Label>
            <Input {...register("contact_phone")} placeholder="+1 234 567 8900" error={errors?.contact_phone?.message} />
          </div>
          <div className="space-y-2">
            <Label>Resume (PDF) *</Label>
            <Input {...register("resume")} type="file" accept=".pdf,.doc,.docx" error={errors?.resume?.message} />
          </div>
          <div className="space-y-2">
            <Label>Cover Letter *</Label>
            <textarea
              {...register("cover_letter")}
              rows={8}
              placeholder="Tell the employer why you're a great fit for this role…"
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] resize-none"
            />
            {errors?.cover_letter && <p className="text-sm text-destructive">{errors.cover_letter.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? <><Spinner /> Submitting…</> : "Submit Application"}
          </Button>
        </form>
      </div>
    </MaxWidthContainer>
  );
};

export default ApplyJobPage;
