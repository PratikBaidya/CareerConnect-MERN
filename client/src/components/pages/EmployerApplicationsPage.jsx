import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ChevronLeft, Users, Mail, Phone, FileText, Calendar,
  Briefcase, GraduationCap, Star, Clock, CheckCircle,
  XCircle, Eye, AlertCircle, MapPin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { Spinner } from "@/components/ui/spinner";
import { useJob, useJobApplications, useUpdateApplicationStatus } from "../../api/jobServices";
import toast from "react-hot-toast";

// ── Status config ──────────────────────────────────────────────
const STATUS_CONFIG = {
  pending:     { variant: "secondary",    icon: Clock,         label: "Pending" },
  reviewed:    { variant: "outline",      icon: Eye,           label: "Reviewed" },
  shortlisted: { variant: "default",      icon: Star,          label: "Shortlisted" },
  accepted:    { variant: "default",      icon: CheckCircle,   label: "Accepted" },
  rejected:    { variant: "destructive",  icon: XCircle,       label: "Rejected" },
};

const STATUS_ORDER = ["pending", "reviewed", "shortlisted", "accepted", "rejected"];

// ── Applicant Detail Panel ─────────────────────────────────────
const ApplicantPanel = ({ app, onStatusChange, isUpdating }) => {
  if (!app) return null;

  const { applicant } = app;
  const config = STATUS_CONFIG[app.status] || STATUS_CONFIG.pending;
  const StatusIcon = config.icon;

  return (
    <div className="border border-border rounded-xl overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-border bg-muted/30 flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary font-semibold text-sm">
            {applicant?.first_name?.[0]}{applicant?.last_name?.[0]}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-foreground truncate">
              {applicant?.first_name} {applicant?.last_name}
            </p>
            <p className="text-xs text-muted-foreground truncate">@{applicant?.username}</p>
          </div>
        </div>
        <Badge variant={config.variant} className="flex items-center gap-1 shrink-0">
          <StatusIcon className="size-3" />
          {config.label}
        </Badge>
      </div>

      <div className="overflow-y-auto flex-1 divide-y divide-border">
        {/* Contact Info */}
        <div className="px-5 py-4 space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Contact</p>
          <div className="flex items-center gap-2 text-sm">
            <Mail className="size-4 text-muted-foreground shrink-0" />
            <a href={`mailto:${app.contact_email}`} className="text-primary hover:underline truncate">
              {app.contact_email}
            </a>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="size-4 text-muted-foreground shrink-0" />
            <a href={`tel:${app.contact_phone}`} className="hover:underline">
              {app.contact_phone}
            </a>
          </div>
          {applicant?.email && applicant.email !== app.contact_email && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="size-4 shrink-0" />
              <span className="truncate">{applicant.email} (account)</span>
            </div>
          )}
        </div>

        {/* Applicant Profile */}
        <div className="px-5 py-4 space-y-3">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Profile</p>
          {applicant?.skills && (
            <div className="flex items-start gap-2 text-sm">
              <Star className="size-4 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground mb-1">Skills</p>
                <div className="flex flex-wrap gap-1">
                  {applicant.skills.split(",").map((s) => s.trim()).filter(Boolean).map((skill) => (
                    <span key={skill} className="px-2 py-0.5 bg-primary/10 text-primary rounded text-xs">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
          {applicant?.experience_years != null && (
            <div className="flex items-center gap-2 text-sm">
              <Briefcase className="size-4 text-muted-foreground shrink-0" />
              <span>
                <span className="font-medium">{applicant.experience_years}</span>
                <span className="text-muted-foreground"> years of experience</span>
              </span>
            </div>
          )}
          {applicant?.education && (
            <div className="flex items-start gap-2 text-sm">
              <GraduationCap className="size-4 text-muted-foreground shrink-0 mt-0.5" />
              <span>{applicant.education}</span>
            </div>
          )}
          {!applicant?.skills && !applicant?.education && applicant?.experience_years == null && (
            <p className="text-sm text-muted-foreground">No profile details available.</p>
          )}
        </div>

        {/* Cover Letter */}
        <div className="px-5 py-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Cover Letter</p>
          <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
            {app.cover_letter || <span className="text-muted-foreground italic">No cover letter provided.</span>}
          </p>
        </div>

        {/* Applied date */}
        <div className="px-5 py-3 flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="size-3.5" />
          Applied {new Date(app.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </div>
      </div>

      {/* Actions footer */}
      <div className="px-5 py-4 border-t border-border bg-muted/20 space-y-3">
        {app.resume && (
          <a
            href={app.resume}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-primary text-primary text-sm font-medium hover:bg-primary/10 transition-colors"
          >
            <FileText className="size-4" /> View Resume
          </a>
        )}
        <div>
          <p className="text-xs text-muted-foreground mb-2">Update Status</p>
          <div className="flex gap-1.5 flex-wrap">
            {STATUS_ORDER.filter((s) => s !== app.status).map((s) => {
              const cfg = STATUS_CONFIG[s];
              return (
                <button
                  key={s}
                  disabled={isUpdating}
                  onClick={() => onStatusChange(app._id, s)}
                  className="text-xs px-3 py-1 rounded-md border border-border hover:bg-muted capitalize transition-colors disabled:opacity-50"
                >
                  {cfg.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── Application Row ────────────────────────────────────────────
const ApplicationRow = ({ app, isSelected, onClick }) => {
  const config = STATUS_CONFIG[app.status] || STATUS_CONFIG.pending;
  const StatusIcon = config.icon;

  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-5 py-4 hover:bg-muted/20 transition-colors border-l-2 ${
        isSelected ? "bg-primary/5 border-primary" : "border-transparent"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="size-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary font-semibold text-xs">
          {app.applicant?.first_name?.[0]}{app.applicant?.last_name?.[0]}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm text-foreground truncate">
            {app.applicant?.first_name} {app.applicant?.last_name}
          </p>
          <p className="text-xs text-muted-foreground truncate">{app.contact_email}</p>
        </div>
        <Badge variant={config.variant} className="flex items-center gap-1 shrink-0 text-xs">
          <StatusIcon className="size-3" />
          {config.label}
        </Badge>
      </div>
    </button>
  );
};

// ── Main Page ──────────────────────────────────────────────────
const EmployerApplicationsPage = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [selectedAppId, setSelectedAppId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: jobData } = useJob(jobId);
  const { data: appsData, isPending } = useJobApplications(jobId);
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateApplicationStatus();

  const job = jobData?.job;
  const applications = appsData?.applications || [];

  const filtered = statusFilter === "all"
    ? applications
    : applications.filter((a) => a.status === statusFilter);

  const selectedApp = applications.find((a) => a._id === selectedAppId);

  const handleStatusChange = (appId, status) => {
    updateStatus({ appId, status }, {
      onSuccess: () => toast.success(`Marked as ${STATUS_CONFIG[status]?.label}`),
      onError: () => toast.error("Failed to update status"),
    });
  };

  // Summary counts
  const counts = Object.fromEntries(
    STATUS_ORDER.map((s) => [s, applications.filter((a) => a.status === s).length])
  );

  return (
    <MaxWidthContainer className="py-8">
      {/* Back nav */}
      <button
        onClick={() => navigate("/employer/dashboard")}
        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ChevronLeft className="size-4" /> Back to Dashboard
      </button>

      {/* Job header */}
      {job && (
        <div className="flex items-center gap-4 mb-6 p-4 bg-muted/50 rounded-xl border border-border">
          <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <Briefcase className="size-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-foreground truncate">{job.title}</h1>
            <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
              <span>{job.company_name}</span>
              <span className="flex items-center gap-1"><MapPin className="size-3" />{job.location}</span>
              <Badge variant={job.is_active ? "default" : "secondary"} className="text-xs">
                {job.is_filled ? "Filled" : job.is_active ? "Active" : "Inactive"}
              </Badge>
            </div>
          </div>
          <Link to={`/jobs/${jobId}`} className="ml-auto shrink-0">
            <Button variant="outline" size="sm" className="flex gap-1.5">
              <Eye className="size-4" /> View Job
            </Button>
          </Link>
        </div>
      )}

      {/* Stats strip */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={() => setStatusFilter("all")}
          className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
            statusFilter === "all" ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-muted"
          }`}
        >
          All ({applications.length})
        </button>
        {STATUS_ORDER.map((s) => {
          const cfg = STATUS_CONFIG[s];
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors capitalize ${
                statusFilter === s ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-muted"
              }`}
            >
              {cfg.label} ({counts[s] || 0})
            </button>
          );
        })}
      </div>

      {/* Main split view */}
      {isPending ? (
        <div className="flex items-center justify-center py-20">
          <Spinner className="size-8" />
        </div>
      ) : applications.length === 0 ? (
        <div className="border border-border rounded-xl p-16 text-center text-muted-foreground">
          <Users className="size-12 mx-auto mb-3 opacity-30" />
          <p className="font-medium text-foreground">No applications yet</p>
          <p className="text-sm mt-1">Share your job listing to attract candidates.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 items-start">
          {/* Left: applicant list */}
          <div className="border border-border rounded-xl overflow-hidden">
            <div className="px-5 py-3 border-b border-border bg-muted/30 flex items-center justify-between">
              <span className="text-sm font-semibold">
                {statusFilter === "all" ? "All Applicants" : `${STATUS_CONFIG[statusFilter]?.label} (${filtered.length})`}
              </span>
              <Badge variant="secondary">{filtered.length}</Badge>
            </div>
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">
                <AlertCircle className="size-6 mx-auto mb-2 opacity-30" />
                No applicants with this status.
              </div>
            ) : (
              <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
                {filtered.map((app) => (
                  <ApplicationRow
                    key={app._id}
                    app={app}
                    isSelected={selectedAppId === app._id}
                    onClick={() => setSelectedAppId(selectedAppId === app._id ? null : app._id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right: detail panel */}
          {selectedApp ? (
            <ApplicantPanel
              app={selectedApp}
              onStatusChange={handleStatusChange}
              isUpdating={isUpdating}
            />
          ) : (
            <div className="border border-border rounded-xl p-16 text-center text-muted-foreground">
              <Users className="size-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Select an applicant to view their full details</p>
            </div>
          )}
        </div>
      )}
    </MaxWidthContainer>
  );
};

export default EmployerApplicationsPage;
