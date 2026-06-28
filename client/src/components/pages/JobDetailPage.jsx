import { useParams, useNavigate, Link } from "react-router-dom";
import { MapPin, Clock, DollarSign, Briefcase, Calendar, ChevronLeft, Bookmark, BookmarkCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/seperator";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { useJob, useSaveJob, useSavedJobs } from "../../api/jobServices";
import useAuthStore from "../../zustand/useAuth";
import useAuthMode from "../../zustand/useAuthMode";
import toast from "react-hot-toast";

const JobDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { setOpen } = useAuthMode();
  const { data, isPending } = useJob(id);
  const { data: savedData } = useSavedJobs();
  const { mutate: saveJob, isPending: isSaving } = useSaveJob();

  const job = data?.job;
  const savedIds = (savedData?.jobs || []).map((j) => j.id);
  const isSaved = savedIds.includes(Number(id));

  const handleSave = () => {
    if (!isAuthenticated) { setOpen(true); return; }
    saveJob(id, {
      onSuccess: (res) => toast.success(res?.message || "Saved!"),
      onError: (err) => toast.error(err.response?.data?.message || "Error"),
    });
  };

  if (isPending) return (
    <MaxWidthContainer className="py-8">
      <div className="animate-pulse space-y-4">
        <div className="h-8 bg-muted rounded w-1/2" />
        <div className="h-4 bg-muted rounded w-1/3" />
        <div className="h-40 bg-muted rounded" />
      </div>
    </MaxWidthContainer>
  );

  if (!job) return <MaxWidthContainer className="py-20 text-center text-muted-foreground">Job not found.</MaxWidthContainer>;

  const salaryRange = job.salary_min && job.salary_max
    ? `$${Number(job.salary_min).toLocaleString()} – $${Number(job.salary_max).toLocaleString()}`
    : job.salary_min ? `$${Number(job.salary_min).toLocaleString()}+` : "Negotiable";

  return (
    <MaxWidthContainer className="py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ChevronLeft className="size-4" /> Back
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-start gap-4">
              {job.company_logo ? (
                <img src={job.company_logo} alt={job.company_name} className="size-16 rounded-xl object-cover border border-border" />
              ) : (
                <div className="size-16 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Briefcase className="size-7 text-primary" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h1 className="text-2xl font-bold text-foreground">{job.title}</h1>
                <p className="text-muted-foreground">{job.company_name}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <Badge>{job.job_type?.replace("-", " ")}</Badge>
                  <Badge variant="outline">{job.category?.toUpperCase()}</Badge>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><MapPin className="size-4 text-primary" />{job.location}</span>
              <span className="flex items-center gap-1.5"><DollarSign className="size-4 text-primary" />{salaryRange}</span>
              <span className="flex items-center gap-1.5"><Clock className="size-4 text-primary" />{job.experience_required}+ yrs</span>
              {job.deadline && <span className="flex items-center gap-1.5"><Calendar className="size-4 text-primary" />{new Date(job.deadline).toLocaleDateString()}</span>}
            </div>
            <div className="flex gap-3 flex-wrap items-center">
              {job.is_filled ? (
                <Badge variant="secondary" className="text-sm px-3 py-1.5">Position Filled</Badge>
              ) : job.deadline && new Date() > new Date(job.deadline) ? (
                <Badge variant="secondary" className="text-sm px-3 py-1.5">Applications Closed</Badge>
              ) : isAuthenticated && user?.user_type === "seeker" ? (
                <Link to={`/jobs/${id}/apply`}><Button size="lg">Apply Now</Button></Link>
              ) : !isAuthenticated ? (
                <Button size="lg" onClick={() => setOpen(true)}>Apply Now</Button>
              ) : null}
              <Button variant="outline" size="lg" onClick={handleSave} disabled={isSaving}>
                {isSaved ? <><BookmarkCheck className="size-4" /> Saved</> : <><Bookmark className="size-4" /> Save Job</>}
              </Button>
            </div>
          </div>

          {[{ title: "Job Description", content: job.description },
            { title: "Responsibilities", content: job.responsibilities },
            { title: "Requirements", content: job.requirements }].map((s) => s.content && (
            <div key={s.title} className="border border-border rounded-xl p-6 space-y-3">
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <Separator />
              <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{s.content}</p>
            </div>
          ))}

          {job.skills_required && (
            <div className="border border-border rounded-xl p-6 space-y-3">
              <h2 className="text-lg font-semibold">Required Skills</h2>
              <Separator />
              <div className="flex flex-wrap gap-2">
                {job.skills_required.split(",").map((s) => (
                  <span key={s} className="bg-primary/10 text-primary text-sm px-3 py-1 rounded-full">{s.trim()}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="border border-border rounded-xl p-4 space-y-3 sticky top-20">
            <h3 className="font-semibold">Job Overview</h3>
            <Separator />
            {[["Category", job.category], ["Job Type", job.job_type], ["Experience", `${job.experience_required}+ years`], ["Salary", salaryRange], ["Location", job.location]].map(([label, value]) => (
              <div key={label} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-medium capitalize">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MaxWidthContainer>
  );
};

export default JobDetailPage;
