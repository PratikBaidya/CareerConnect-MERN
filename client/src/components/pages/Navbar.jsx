import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Search, Briefcase } from "lucide-react";
import { Input } from "@/components/ui/input";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import useAuthStore from "../../zustand/useAuth";
import AuthDialog from "../AuthDialog";
import ProfileMenu from "../ProfileMenu";
import { useDebounce } from "use-debounce";

const Navbar = () => {
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 400);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/jobs?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <nav className="border-b border-border py-3 bg-white sticky top-0 z-50 shadow-sm">
      <MaxWidthContainer className="flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center">
            <Briefcase className="size-4 text-white" />
          </div>
          <span className="font-bold text-xl text-foreground">
            Career<span className="text-primary">Connect</span>
          </span>
        </Link>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md hidden sm:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search jobs, companies, skills…"
              className="pl-9"
            />
          </div>
        </form>

        {/* Nav links */}
        <div className="flex items-center gap-4">
          <Link to="/jobs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:block">
            Browse Jobs
          </Link>
          <Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden md:block">
            About
          </Link>
          {isAuthenticated ? <ProfileMenu /> : <AuthDialog />}
        </div>
      </MaxWidthContainer>
    </nav>
  );
};

export default Navbar;
