import { Briefcase, Users, FileText, MessageSquare, TrendingUp } from "lucide-react";
import { useAdminStats, useAdminUsers, useAdminJobs, useAdminApplications } from "../../../api/profileServices";
import { Badge } from "@/components/ui/badge";

const AdminDashboard = () => {
  const { data: stats } = useAdminStats();
  const { data: usersData } = useAdminUsers();
  const { data: jobsData } = useAdminJobs();
  const { data: appsData } = useAdminApplications();

  const s = stats || {};
  const cards = [
    { label: "Total Users", value: s.total_users ?? "—", sub: `${s.seekers ?? 0} seekers · ${s.employers ?? 0} employers`, icon: Users, color: "text-blue-600 bg-blue-50" },
    { label: "Total Jobs", value: s.total_jobs ?? "—", sub: `${s.active_jobs ?? 0} active`, icon: Briefcase, color: "text-green-600 bg-green-50" },
    { label: "Applications", value: s.total_applications ?? "—", sub: `${s.pending_applications ?? 0} pending`, icon: FileText, color: "text-yellow-600 bg-yellow-50" },
    { label: "Contacts", value: s.total_contacts ?? "—", sub: `${s.unresolved_contacts ?? 0} unresolved`, icon: MessageSquare, color: "text-purple-600 bg-purple-50" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Dashboard Overview</h1>
        <p className="text-sm text-muted-foreground">CareerConnect admin summary</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="border border-border rounded-xl p-4">
            <div className="flex items-start justify-between mb-3">
              <div className={`size-9 rounded-lg flex items-center justify-center ${c.color}`}>
                <c.icon className="size-4" />
              </div>
              <TrendingUp className="size-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold text-foreground">{c.value}</div>
            <div className="text-xs font-medium text-foreground">{c.label}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{c.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-muted/30 text-sm font-semibold">Recent Users</div>
          <div className="divide-y divide-border">
            {(usersData?.users || []).slice(0, 5).map((u) => (
              <div key={u._id} className="px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{u.first_name} {u.last_name}</p>
                  <p className="text-xs text-muted-foreground">{u.email}</p>
                </div>
                <Badge variant={u.user_type === "employer" ? "default" : "secondary"} className="capitalize text-xs">{u.user_type}</Badge>
              </div>
            ))}
            {!usersData?.users?.length && <div className="px-4 py-6 text-sm text-muted-foreground text-center">No users yet</div>}
          </div>
        </div>

        {/* Recent Applications */}
        <div className="border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-muted/30 text-sm font-semibold">Recent Applications</div>
          <div className="divide-y divide-border">
            {(appsData?.applications || []).slice(0, 5).map((a) => (
              <div key={a._id} className="px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{a.job?.title}</p>
                  <p className="text-xs text-muted-foreground">{a.applicant?.first_name} {a.applicant?.last_name}</p>
                </div>
                <Badge variant={a.status === "accepted" ? "default" : a.status === "rejected" ? "destructive" : "secondary"} className="capitalize text-xs">{a.status}</Badge>
              </div>
            ))}
            {!appsData?.applications?.length && <div className="px-4 py-6 text-sm text-muted-foreground text-center">No applications yet</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
