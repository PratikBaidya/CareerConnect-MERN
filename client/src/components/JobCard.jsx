import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, DollarSign, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const JOB_TYPE_COLORS = {
  "full-time": "default",
  "part-time": "secondary",
  "contract": "outline",
  "internship": "secondary",
  "remote": "default",
};

const JobCard = ({ job }) => {
  const salaryRange =
    job.salary_min && job.salary_max
      ? `$${Number(job.salary_min).toLocaleString()} – $${Number(job.salary_max).toLocaleString()}`
      : job.salary_min
      ? `$${Number(job.salary_min).toLocaleString()}+`
      : "Negotiable";

  const postedAgo = () => {
    const days = Math.floor((Date.now() - new Date(job.posted_date)) / 86400000);
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    return `${days} days ago`;
  };

  return (
    <Link to={`/jobs/${job.id}`}>
      <div className="group border border-border rounded-xl p-5 bg-card hover:shadow-md hover:border-primary/30 transition-all duration-200 flex flex-col gap-3 h-full">
        {/* Header */}
        <div className="flex items-start gap-3">
          {job.company_logo ? (
            <img src={job.company_logo} alt={job.company_name} className="size-12 rounded-lg object-cover border border-border" />
          ) : (
            <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Briefcase className="size-5 text-primary" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">{job.title}</h3>
            <p className="text-sm text-muted-foreground">{job.company_name}</p>
          </div>
          <Badge variant={JOB_TYPE_COLORS[job.job_type] || "secondary"} className="shrink-0 capitalize">
            {job.job_type?.replace("-", " ")}
          </Badge>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">{job.description}</p>

        {/* Meta */}
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-auto">
          <span className="flex items-center gap-1">
            <MapPin className="size-3" /> {job.location || "Remote"}
          </span>
          <span className="flex items-center gap-1">
            <DollarSign className="size-3" /> {salaryRange}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3" /> {postedAgo()}
          </span>
        </div>

        {/* Skills */}
        {job.skills_required && (
          <div className="flex flex-wrap gap-1.5">
            {job.skills_required.split(",").slice(0, 4).map((skill) => (
              <span key={skill} className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                {skill.trim()}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};

export default JobCard;
