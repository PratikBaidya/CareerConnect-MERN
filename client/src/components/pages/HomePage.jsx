import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search, Briefcase, Users, Building2, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { useJobs } from "../../api/jobServices";
import JobCard from "../JobCard";
import useAuthStore from "../../zustand/useAuth";
import useAuthMode from "../../zustand/useAuthMode";

const CATEGORIES = [
  { label: "IT & Software", value: "it", icon: "💻" },
  { label: "Business", value: "business", icon: "📊" },
  { label: "Finance", value: "finance", icon: "💰" },
  { label: "Marketing", value: "marketing", icon: "📢" },
  { label: "Healthcare", value: "healthcare", icon: "🏥" },
  { label: "Engineering", value: "engineering", icon: "⚙️" },
  { label: "Education", value: "education", icon: "📚" },
  { label: "Sales", value: "sales", icon: "🤝" },
];

const STATS = [
  { icon: Briefcase, label: "Jobs Posted", value: "10,000+" },
  { icon: Users, label: "Job Seekers", value: "50,000+" },
  { icon: Building2, label: "Companies", value: "2,500+" },
  { icon: TrendingUp, label: "Success Rate", value: "87%" },
];

const HomePage = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { setOpen } = useAuthMode();
  const { data } = useJobs({ limit: 6 });
  const recentJobs = data?.jobs || [];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(search)}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary/5 via-background to-primary/10 py-20 px-4">
        <MaxWidthContainer className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
            Find Your Dream <span className="text-primary">Career</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Connect with top employers. Discover thousands of opportunities across all industries.
          </p>
          <form onSubmit={handleSearch} className="flex max-w-lg mx-auto gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Job title, skills, or company…" className="pl-9 h-11" />
            </div>
            <Button type="submit" size="lg" className="h-11 px-6">Search</Button>
          </form>
          {!isAuthenticated && (
            <div className="flex items-center justify-center gap-4">
              <Button variant="outline" onClick={() => setOpen(true)}>Get Started Free</Button>
              <Link to="/jobs"><Button variant="ghost">Browse All Jobs</Button></Link>
            </div>
          )}
        </MaxWidthContainer>
      </section>

      {/* Stats */}
      <section className="border-y border-border py-10 bg-white">
        <MaxWidthContainer>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <div className="flex justify-center mb-2">
                  <div className="size-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <s.icon className="size-5 text-primary" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-foreground">{s.value}</div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </MaxWidthContainer>
      </section>

      {/* Categories */}
      <section className="py-14 px-4">
        <MaxWidthContainer>
          <h2 className="text-2xl font-bold text-foreground mb-6">Browse by Category</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link key={cat.value} to={`/jobs?category=${cat.value}`}
                className="border border-border rounded-xl p-4 hover:border-primary/40 hover:bg-primary/5 transition-all group text-center">
                <div className="text-2xl mb-2">{cat.icon}</div>
                <div className="text-sm font-medium text-foreground group-hover:text-primary">{cat.label}</div>
              </Link>
            ))}
          </div>
        </MaxWidthContainer>
      </section>

      {/* Latest Jobs */}
      <section className="py-14 px-4 bg-muted/30">
        <MaxWidthContainer>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Latest Jobs</h2>
            <Link to="/jobs" className="text-sm text-primary hover:underline">View all</Link>
          </div>
          {recentJobs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recentJobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">No jobs found yet.</div>
          )}
        </MaxWidthContainer>
      </section>

      {/* CTA for employers */}
      <section className="bg-primary py-14 px-4">
        <MaxWidthContainer className="text-center text-primary-foreground space-y-4">
          <h2 className="text-3xl font-bold">Are you hiring?</h2>
          <p className="text-primary-foreground/80 max-w-md mx-auto">
            Post your job listing and reach thousands of qualified candidates from all over.
          </p>
          {isAuthenticated && user?.user_type === "employer" ? (
            <Link to="/employer/post-job"><Button variant="secondary" size="lg">Post a Job</Button></Link>
          ) : (
            <Button variant="secondary" size="lg" onClick={() => setOpen(true)}>Get Started as Employer</Button>
          )}
        </MaxWidthContainer>
      </section>
    </div>
  );
};

export default HomePage;
