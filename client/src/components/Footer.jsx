import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";

const Footer = () => (
  <footer className="border-t border-border bg-muted/30 py-10 mt-auto">
    <MaxWidthContainer>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-lg bg-primary flex items-center justify-center">
              <Briefcase className="size-4 text-white" />
            </div>
            <span className="font-bold text-foreground">Career<span className="text-primary">Connect</span></span>
          </div>
          <p className="text-sm text-muted-foreground">Connecting talent with opportunity. Find your next role or hire the best.</p>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-foreground text-sm">For Job Seekers</h4>
          <div className="flex flex-col gap-1.5">
            <Link to="/jobs" className="text-sm text-muted-foreground hover:text-primary transition-colors">Browse Jobs</Link>
            <Link to="/seeker/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">My Dashboard</Link>
            <Link to="/seeker/profile" className="text-sm text-muted-foreground hover:text-primary transition-colors">My Profile</Link>
          </div>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold text-foreground text-sm">For Employers</h4>
          <div className="flex flex-col gap-1.5">
            <Link to="/employer/post-job" className="text-sm text-muted-foreground hover:text-primary transition-colors">Post a Job</Link>
            <Link to="/employer/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors">Dashboard</Link>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} CareerConnect. All rights reserved.
      </div>
    </MaxWidthContainer>
  </footer>
);

export default Footer;
