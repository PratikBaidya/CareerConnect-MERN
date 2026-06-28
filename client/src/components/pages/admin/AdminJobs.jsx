import { useState } from "react";
import { Trash2, ToggleLeft, ToggleRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useAdminJobs, useToggleJobStatus, useDeleteAdminJob } from "../../../api/profileServices";
import { useDebounce } from "use-debounce";
import toast from "react-hot-toast";

const AdminJobs = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [debouncedSearch] = useDebounce(search, 400);
  const { data, isPending } = useAdminJobs({ page, search: debouncedSearch });
  const { mutate: toggleJob } = useToggleJobStatus();
  const { mutate: deleteJob } = useDeleteAdminJob();

  const jobs = data?.jobs || [];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Manage Jobs</h1>
        <Badge variant="secondary">{data?.total ?? 0} jobs</Badge>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search jobs…" className="pl-9" />
      </div>
      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              {["Title", "Company", "Type", "Status", "Posted", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isPending ? (
              <tr><td colSpan={6} className="py-10 text-center"><Spinner className="mx-auto" /></td></tr>
            ) : jobs.length === 0 ? (
              <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">No jobs found</td></tr>
            ) : jobs.map((j) => (
              <tr key={j.id} className="hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3 font-medium max-w-48 truncate">{j.title}</td>
                <td className="px-4 py-3 text-muted-foreground">{j.company_name}</td>
                <td className="px-4 py-3 capitalize"><Badge variant="outline">{j.job_type?.replace("-"," ")}</Badge></td>
                <td className="px-4 py-3"><Badge variant={j.is_active ? "default" : "secondary"}>{j.is_active ? "Active" : "Inactive"}</Badge></td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(j.posted_date).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon-sm" onClick={() => toggleJob(j.id, {
                      onSuccess: () => toast.success("Toggled"), onError: () => toast.error("Failed"),
                    })}>
                      {j.is_active ? <ToggleRight className="size-4 text-green-600" /> : <ToggleLeft className="size-4 text-muted-foreground" />}
                    </Button>
                    <Button variant="ghost" size="icon-sm" className="text-destructive" onClick={() => {
                      if (!confirm("Delete this job?")) return;
                      deleteJob(j.id, { onSuccess: () => toast.success("Deleted"), onError: () => toast.error("Failed") });
                    }}>
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminJobs;
