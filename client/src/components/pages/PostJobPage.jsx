import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { usePostJob, useUpdateJob, useJob } from "../../api/jobServices";
import { jobPostValidationSchema } from "../validation/validation";
import toast from "react-hot-toast";
import { useEffect } from "react";

const CATEGORIES = ["it","business","finance","marketing","sales","healthcare","education","engineering","other"];
const JOB_TYPES = ["full-time","part-time","contract","internship","remote"];

const PostJobPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const { data } = useJob(id);
  const { mutate: postJob, isPending: isPosting } = usePostJob();
  const { mutate: updateJob, isPending: isUpdating } = useUpdateJob();
  const isPending = isPosting || isUpdating;

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(jobPostValidationSchema),
  });

  useEffect(() => {
    if (isEdit && data?.job) reset(data.job);
  }, [data, isEdit, reset]);

  const onSubmit = (formData) => {
    const action = isEdit
      ? updateJob({ id, data: formData }, { onSuccess: () => { toast.success("Job updated!"); navigate("/employer/dashboard"); }, onError: (e) => toast.error(e.response?.data?.message || "Error") })
      : postJob(formData, { onSuccess: () => { toast.success("Job posted!"); navigate("/employer/dashboard"); }, onError: (e) => toast.error(e.response?.data?.message || "Error") });
  };

  const Field = ({ name, label, children, required }) => (
    <div className="space-y-2">
      <Label>{label}{required && " *"}</Label>
      {children}
      {errors[name] && <p className="text-sm text-destructive">{errors[name].message}</p>}
    </div>
  );

  return (
    <MaxWidthContainer className="py-8 max-w-3xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6">
        <ChevronLeft className="size-4" /> Back
      </button>
      <div className="border border-border rounded-xl p-6 space-y-6">
        <h1 className="text-xl font-bold">{isEdit ? "Edit Job Posting" : "Post a New Job"}</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field name="title" label="Job Title" required>
              <Input {...register("title")} placeholder="e.g. Senior React Developer" error={errors?.title?.message} />
            </Field>
            <Field name="company_name" label="Company Name" required>
              <Input {...register("company_name")} placeholder="Acme Corp" error={errors?.company_name?.message} />
            </Field>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field name="category" label="Category" required>
              <select {...register("category")} className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]">
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c.replace("-"," ")}</option>)}
              </select>
              {errors?.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
            </Field>
            <Field name="job_type" label="Job Type" required>
              <select {...register("job_type")} className="w-full h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]">
                <option value="">Select type</option>
                {JOB_TYPES.map((t) => <option key={t} value={t} className="capitalize">{t.replace("-"," ")}</option>)}
              </select>
              {errors?.job_type && <p className="text-sm text-destructive">{errors.job_type.message}</p>}
            </Field>
          </div>

          <Field name="location" label="Location" required>
            <Input {...register("location")} placeholder="New York, NY / Remote" error={errors?.location?.message} />
          </Field>

          <div className="grid grid-cols-3 gap-5">
            <Field name="experience_required" label="Experience (years)" required>
              <Input {...register("experience_required")} type="number" min="0" placeholder="2" error={errors?.experience_required?.message} />
            </Field>
            <Field name="salary_min" label="Min Salary ($)">
              <Input {...register("salary_min")} type="number" placeholder="50000" error={errors?.salary_min?.message} />
            </Field>
            <Field name="salary_max" label="Max Salary ($)">
              <Input {...register("salary_max")} type="number" placeholder="80000" error={errors?.salary_max?.message} />
            </Field>
          </div>

          <Field name="deadline" label="Application Deadline">
            <Input {...register("deadline")} type="date" error={errors?.deadline?.message} />
          </Field>

          <Field name="skills_required" label="Required Skills (comma-separated)" required>
            <Input {...register("skills_required")} placeholder="React, Node.js, MongoDB" error={errors?.skills_required?.message} />
          </Field>

          {[{ name: "description", label: "Job Description", placeholder: "Describe the role, company culture, benefits…" },
            { name: "responsibilities", label: "Responsibilities", placeholder: "List the key responsibilities…" },
            { name: "requirements", label: "Requirements", placeholder: "List qualifications, education, skills…" }].map((f) => (
            <Field key={f.name} name={f.name} label={f.label} required>
              <textarea {...register(f.name)} rows={5} placeholder={f.placeholder}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] resize-none" />
              {errors[f.name] && <p className="text-sm text-destructive">{errors[f.name].message}</p>}
            </Field>
          ))}

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? <><Spinner /> {isEdit ? "Updating…" : "Posting…"}</> : isEdit ? "Update Job" : "Post Job"}
          </Button>
        </form>
      </div>
    </MaxWidthContainer>
  );
};

export default PostJobPage;
