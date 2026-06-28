import { Link } from "react-router-dom";
import { Briefcase, Bookmark, Clock, CheckCircle, XCircle, Eye, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/seperator";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { useMyApplications, useSavedJobs } from "../../api/jobServices";
import useAuthStore from "../../zustand/useAuth";

const STATUS_CONFIG = {
  pending:     { label: "Pending",     variant: "secondary", icon: Clock },
  reviewed:    { label: "Reviewed",    variant: "outline",   icon: Eye },
  shortlisted: { label: "Shortlisted", variant: "default",   icon: CheckCircle },
  rejected:    { label: "Rejected",    variant: "destructive", icon: XCircle },
  accepted:    { label: "Accepted",    variant: "default",   icon: CheckCircle },
};

const SeekerDashboard = () => {
  const { user } = useAuthStore();
  const { data: appsData, isPending: appsLoading } = useMyApplications();
  const { data: savedData, isPending: savedLoading } = useSavedJobs();

  const applications = appsData?.applications || [];
  const savedJobs = savedData?.jobs || [];

  const stats = [
    { label: "Total Applied", value: applications.length, icon: Briefcase, color: "text-blue-600 bg-blue-50" },
    { label: "Shortlisted", value: applications.filter((a) => a.status === "shortlisted").length, icon: CheckCircle, color: "text-green-600 bg-green-50" },
    { label: "Pending", value: applications.filter((a) => a.status === "pending").length, icon: Clock, color: "text-yellow-600 bg-yellow-50" },
    { label: "Saved Jobs", value: savedJobs.length, icon: Bookmark, color: "text-purple-600 bg-purple-50" },
  ];

  return (
    <MaxWidthContainer className="py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.first_name}!</p>
        </div>
        <Link to="/seeker/profile">
          <Button variant="outline" className="flex gap-2"><User className="size-4" /> Edit Profile</Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="border border-border rounded-xl p-4 flex items-center gap-3">
            <div className={`size-10 rounded-lg flex items-center justify-center ${s.color}`}>
              <s.icon className="size-5" />
            </div>
            <div>
              <div className="text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Applications */}
        <div className="lg:col-span-2">
          <div className="border border-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30">
              <h2 className="font-semibold text-foreground">My Applications</h2>
              <Badge variant="secondary">{applications.length}</Badge>
            </div>
            {appsLoading ? (
              <div className="p-6 space-y-3">
                {[...Array(3)].map((_, i) => <div key={i} className="h-16 bg-muted rounded-lg animate-pulse" />)}
              </div>
            ) : applications.length === 0 ? (
              <div className="p-10 text-center text-muted-foreground">
                <Briefcase className="size-10 mx-auto mb-2 opacity-30" />
                <p>No applications yet. <Link to="/jobs" className="text-primary hover:underline">Browse jobs</Link></p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {applications.map((app) => {
                  const cfg = STATUS_CONFIG[app.status] || STATUS_CONFIG.pending;
                  const StatusIcon = cfg.icon;
                  return (
                    <div key={app._id} className="px-5 py-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                      <div className="min-w-0">
                        <p className="font-medium text-foreground truncate">{app.job?.title}</p>
                        <p className="text-sm text-muted-foreground">{app.job?.company_name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{new Date(app.createdAt).toLocaleDateString()}</p>
                      </div>
                      <Badge variant={cfg.variant} className="flex items-center gap-1 shrink-0 ml-4">
                        <StatusIcon className="size-3" /> {cfg.label}
                      </Badge>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Saved Jobs */}
        <div>
          <div className="border border-border rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30">
              <h2 className="font-semibold text-foreground">Saved Jobs</h2>
              <Badge variant="secondary">{savedJobs.length}</Badge>
            </div>
            {savedLoading ? (
              <div className="p-4 space-y-2">
                {[...Array(3)].map((_, i) => <div key={i} className="h-12 bg-muted rounded animate-pulse" />)}
              </div>
            ) : savedJobs.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                <Bookmark className="size-8 mx-auto mb-2 opacity-30" />
                No saved jobs yet.
              </div>
            ) : (
              <div className="divide-y divide-border">
                {savedJobs.map((job) => (
                  <Link key={job.id} to={`/jobs/${job.id}`} className="block px-4 py-3 hover:bg-muted/30 transition-colors">
                    <p className="font-medium text-sm text-foreground truncate">{job.title}</p>
                    <p className="text-xs text-muted-foreground">{job.company_name}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MaxWidthContainer>
  );
};

export default SeekerDashboard;
