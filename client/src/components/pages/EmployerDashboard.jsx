import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Briefcase, Users, Eye, Trash2, ToggleLeft, ToggleRight, CheckCircle, XCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { Spinner } from "@/components/ui/spinner";
import { useEmployerJobs, useDeleteJob, useJobApplications, useUpdateApplicationStatus } from "../../api/jobServices";
import useAuthStore from "../../zustand/useAuth";
import toast from "react-hot-toast";

const STATUS_COLORS = {
  pending: "secondary", reviewed: "outline", shortlisted: "default", rejected: "destructive", accepted: "default",
};

const EmployerDashboard = () => {
  const { user } = useAuthStore();
  const { data, isPending } = useEmployerJobs();
  const { mutate: deleteJob } = useDeleteJob();
  const { mutate: updateStatus } = useUpdateApplicationStatus();
  const [selectedJob, setSelectedJob] = useState(null);
  const { data: appsData, isPending: appsLoading } = useJobApplications(selectedJob);

  const jobs = data?.jobs || [];
  const applications = appsData?.applications || [];

  const stats = [
    { label: "Total Jobs", value: jobs.length, icon: Briefcase },
    { label: "Active Jobs", value: jobs.filter((j) => j.is_active).length, icon: ToggleRight },
    { label: "Total Applicants", value: jobs.reduce((acc, j) => acc + (j.application_count || 0), 0), icon: Users },
  ];

  const handleDelete = (id) => {
    if (!confirm("Delete this job posting?")) return;
    deleteJob(id, {
      onSuccess: () => toast.success("Job deleted"),
      onError: () => toast.error("Failed to delete"),
    });
  };

  const handleStatusChange = (appId, status) => {
    updateStatus({ appId, status }, {
      onSuccess: () => toast.success(`Status updated to ${status}`),
      onError: () => toast.error("Failed to update status"),
    });
  };

  return (
    <MaxWidthContainer className="py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Employer Dashboard</h1>
          <p className="text-muted-foreground">Welcome, {user?.first_name}! Manage your job postings here.</p>
        </div>
        <Link to="/employer/post-job">
          <Button className="flex gap-2"><Plus className="size-4" /> Post a Job</Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="border border-border rounded-xl p-4 flex items-center gap-3">
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <s.icon className="size-5 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* My Jobs */}
        <div className="border border-border rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border bg-muted/30 flex items-center justify-between">
            <h2 className="font-semibold">My Job Postings</h2>
            <Badge variant="secondary">{jobs.length}</Badge>
          </div>
          {isPending ? (
            <div className="p-6"><Spinner className="mx-auto" /></div>
          ) : jobs.length === 0 ? (
            <div className="p-10 text-center text-muted-foreground">
              <Briefcase className="size-10 mx-auto mb-2 opacity-30" />
              <p>No jobs posted yet. <Link to="/employer/post-job" className="text-primary hover:underline">Post your first job</Link></p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {jobs.map((job) => (
                <div key={job.id} className={`px-5 py-4 hover:bg-muted/20 transition-colors ${selectedJob === job.id ? "bg-primary/5 border-l-2 border-primary" : ""}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 cursor-pointer" onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}>
                      <p className="font-medium text-foreground truncate">{job.title}</p>
                      <div className="flex items-center gap-2 mt-1">
                        {job.is_filled ? (
                          <Badge variant="outline" className="text-xs border-green-500 text-green-600">Filled</Badge>
                        ) : (
                          <Badge variant={job.is_active ? "default" : "secondary"} className="text-xs">
                            {job.is_active ? "Active" : "Inactive"}
                          </Badge>
                        )}
                        <span className="text-xs text-muted-foreground">{job.application_count || 0} applicants</span>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Link to={`/employer/jobs/${job.id}/applications`}>
                        <Button variant="ghost" size="icon-sm" title="View all applications">
                          <Users className="size-4" />
                        </Button>
                      </Link>
                      <Link to={`/employer/edit-job/${job.id}`}>
                        <Button variant="ghost" size="icon-sm"><Eye className="size-4" /></Button>
                      </Link>
                      <Button variant="ghost" size="icon-sm" className="text-destructive" onClick={() => handleDelete(job.id)}>
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Applications for selected job */}
        <div className="border border-border rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-border bg-muted/30">
            <h2 className="font-semibold">
              {selectedJob ? `Applications (${applications.length})` : "Select a job to view applications"}
            </h2>
          </div>
          {!selectedJob ? (
            <div className="p-10 text-center text-muted-foreground">
              <Users className="size-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm">Click a job on the left to see its applicants</p>
            </div>
          ) : appsLoading ? (
            <div className="p-6"><Spinner className="mx-auto" /></div>
          ) : applications.length === 0 ? (
            <div className="p-10 text-center text-muted-foreground text-sm">No applications yet for this job.</div>
          ) : (
            <div className="divide-y divide-border">
              {applications.map((app) => (
                <div key={app._id} className="px-5 py-4 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-sm">{app.applicant?.first_name} {app.applicant?.last_name}</p>
                      <p className="text-xs text-muted-foreground">{app.contact_email}</p>
                    </div>
                    <Badge variant={STATUS_COLORS[app.status]}>{app.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{app.cover_letter}</p>
                  <div className="flex gap-1 flex-wrap">
                    {["reviewed", "shortlisted", "rejected", "accepted"].map((s) => (
                      <button key={s} onClick={() => handleStatusChange(app._id, s)}
                        className="text-xs px-2 py-0.5 rounded border border-border hover:bg-muted capitalize transition-colors">
                        {s}
                      </button>
                    ))}
                    {app.resume && (
                      <a href={app.resume} target="_blank" rel="noreferrer"
                        className="text-xs px-2 py-0.5 rounded border border-primary text-primary hover:bg-primary/10 transition-colors">
                        Resume
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MaxWidthContainer>
  );
};

export default EmployerDashboard;
