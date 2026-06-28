import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "use-debounce";
import { SlidersHorizontal } from "lucide-react";
import MaxWidthContainer from "@/components/ui/maxwidthcontainer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/seperator";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Pagination, PaginationContent, PaginationItem, PaginationPrevious, PaginationNext, PaginationLink,
} from "@/components/ui/pagination";
import { useJobs } from "../../api/jobServices";
import JobCard from "../JobCard";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { label: "All", value: "" },
  { label: "IT & Software", value: "it" },
  { label: "Business", value: "business" },
  { label: "Finance", value: "finance" },
  { label: "Marketing", value: "marketing" },
  { label: "Sales", value: "sales" },
  { label: "Healthcare", value: "healthcare" },
  { label: "Education", value: "education" },
  { label: "Engineering", value: "engineering" },
  { label: "Other", value: "other" },
];

const JOB_TYPES = [
  { label: "All Types", value: "" },
  { label: "Full Time", value: "full-time" },
  { label: "Part Time", value: "part-time" },
  { label: "Contract", value: "contract" },
  { label: "Internship", value: "internship" },
  { label: "Remote", value: "remote" },
];

const SORT_OPTIONS = [
  { label: "Newest", value: "-posted_date" },
  { label: "Oldest", value: "posted_date" },
  { label: "Salary ↑", value: "salary_max" },
  { label: "Salary ↓", value: "-salary_max" },
];

const JobListingsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [jobType, setJobType] = useState(searchParams.get("job_type") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [minSalary, setMinSalary] = useState(searchParams.get("min_salary") || "");
  const [sort, setSort] = useState(searchParams.get("sort") || "-posted_date");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

  const [debouncedSearch] = useDebounce(search, 400);
  const [debouncedLocation] = useDebounce(location, 400);
  const [debouncedMinSalary] = useDebounce(minSalary, 400);

  useEffect(() => {
    const params = {};
    if (debouncedSearch) params.search = debouncedSearch;
    if (category) params.category = category;
    if (jobType) params.job_type = jobType;
    if (debouncedLocation) params.location = debouncedLocation;
    if (debouncedMinSalary) params.min_salary = debouncedMinSalary;
    if (sort) params.sort = sort;
    if (page > 1) params.page = page;
    setSearchParams(params);
  }, [debouncedSearch, category, jobType, debouncedLocation, debouncedMinSalary, sort, page]);

  useEffect(() => { setPage(1); }, [category, jobType, debouncedSearch, debouncedMinSalary]);

  const { data, isPending } = useJobs({
    page, search: debouncedSearch, category, job_type: jobType,
    location: debouncedLocation, min_salary: debouncedMinSalary, sort,
  });

  const jobs = data?.jobs || [];
  const totalPages = data?.totalPages || 1;
  const totalJobs = data?.totalJobs || 0;

  return (
    <MaxWidthContainer className="py-8">
      <div className="flex flex-col gap-6 md:flex-row">
        {/* Sidebar Filters */}
        <aside className={cn("md:w-64 shrink-0", showFilters ? "block" : "hidden md:block")}>
          <div className="border border-border rounded-xl p-4 space-y-5 sticky top-20">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Filters</h3>
              <button
                onClick={() => { setCategory(""); setJobType(""); setMinSalary(""); setLocation(""); }}
                className="text-xs text-primary hover:underline"
              >
                Clear all
              </button>
            </div>
            <Separator />

            <div className="space-y-2">
              <Label>Location</Label>
              <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, country…" />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <div className="flex flex-col gap-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setCategory(cat.value)}
                    className={cn(
                      "text-left text-sm px-2 py-1.5 rounded-md transition-colors",
                      category === cat.value ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                    )}
                  >{cat.label}</button>
                ))}
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Job Type</Label>
              <div className="flex flex-col gap-1">
                {JOB_TYPES.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setJobType(t.value)}
                    className={cn(
                      "text-left text-sm px-2 py-1.5 rounded-md transition-colors",
                      jobType === t.value ? "bg-primary text-primary-foreground" : "hover:bg-muted"
                    )}
                  >{t.label}</button>
                ))}
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Min Salary ($)</Label>
              <Input value={minSalary} onChange={(e) => setMinSalary(e.target.value)} type="number" placeholder="e.g. 50000" />
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Top bar */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="flex-1 relative min-w-0">
              <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search job title, skills…" />
            </div>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="md:hidden flex gap-2">
              <SlidersHorizontal className="size-4" /> Filters
            </Button>
            <div className="flex gap-1 flex-wrap">
              {SORT_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  onClick={() => setSort(o.value)}
                  className={cn(
                    "text-xs px-3 py-1.5 rounded-full border transition-colors",
                    sort === o.value ? "bg-primary text-primary-foreground border-primary" : "border-border hover:bg-muted"
                  )}
                >{o.label}</button>
              ))}
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4">{totalJobs} jobs found</p>

          {isPending ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="border border-border rounded-xl p-5 h-48 animate-pulse bg-muted" />
              ))}
            </div>
          ) : jobs.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {jobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
          ) : (
            <div className="text-center py-20 text-muted-foreground border border-dashed border-border rounded-xl">
              <p className="text-lg font-medium mb-1">No jobs found</p>
              <p className="text-sm">Try adjusting your filters or search terms</p>
            </div>
          )}

          {totalPages > 1 && (
            <Pagination className="mt-8">
              <PaginationContent>
                <PaginationItem><PaginationPrevious onClick={() => setPage((p) => Math.max(1, p - 1))} /></PaginationItem>
                {[...Array(totalPages)].map((_, i) => (
                  <PaginationItem key={i}>
                    <PaginationLink isActive={page === i + 1} onClick={() => setPage(i + 1)}>{i + 1}</PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem><PaginationNext onClick={() => setPage((p) => Math.min(totalPages, p + 1))} /></PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      </div>
    </MaxWidthContainer>
  );
};

export default JobListingsPage;
