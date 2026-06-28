import { LayoutGrid, Home, Briefcase, Users, MessageSquare, FileText } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const items = [
  { title: "Dashboard", url: "/dashboard/main", icon: Home },
  { title: "Jobs", url: "/dashboard/jobs", icon: Briefcase },
  { title: "Applications", url: "/dashboard/applications", icon: FileText },
  { title: "Users", url: "/dashboard/users", icon: Users },
  { title: "Contacts", url: "/dashboard/contacts", icon: MessageSquare },
];

const AdminSidebar = () => {
  const location = useLocation();
  return (
    <aside className="w-60 border-r border-border bg-sidebar min-h-screen shrink-0">
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-xl bg-slate-800 flex items-center justify-center">
            <Briefcase className="size-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold">Career<span className="text-primary">Connect</span></h1>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </div>
      </div>
      <nav className="p-3 space-y-1">
        {items.map((item) => (
          <Link key={item.title} to={item.url}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              location.pathname === item.url
                ? "bg-slate-800 text-white"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
            <item.icon className="size-4" />
            {item.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
