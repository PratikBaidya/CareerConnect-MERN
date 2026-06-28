import { useState } from "react";
import { Trash2, ToggleLeft, ToggleRight, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useAdminUsers, useToggleUserStatus, useDeleteAdminUser } from "../../../api/profileServices";
import toast from "react-hot-toast";
import { useDebounce } from "use-debounce";

const AdminUsers = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 400);
  const { data, isPending } = useAdminUsers();
  const { mutate: toggleStatus } = useToggleUserStatus();
  const { mutate: deleteUser } = useDeleteAdminUser();

  const users = (data?.users || []).filter((u) =>
    !debouncedSearch ||
    `${u.first_name} ${u.last_name} ${u.email} ${u.username}`.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Manage Users</h1>
        <Badge variant="secondary">{users.length} users</Badge>
      </div>
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search users…" className="pl-9" />
      </div>
      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              {["Name", "Email", "Type", "Status", "Joined", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isPending ? (
              <tr><td colSpan={6} className="py-10 text-center"><Spinner className="mx-auto" /></td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">No users found</td></tr>
            ) : users.map((u) => (
              <tr key={u._id} className="hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3 font-medium">{u.first_name} {u.last_name}</td>
                <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                <td className="px-4 py-3">
                  <Badge variant={u.user_type === "employer" ? "default" : "secondary"} className="capitalize">{u.user_type}</Badge>
                </td>
                <td className="px-4 py-3">
                  <Badge variant={u.is_active ? "default" : "destructive"}>{u.is_active ? "Active" : "Inactive"}</Badge>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(u.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon-sm" onClick={() => toggleStatus(u._id, {
                      onSuccess: () => toast.success("Status toggled"), onError: () => toast.error("Failed"),
                    })}>
                      {u.is_active ? <ToggleRight className="size-4 text-green-600" /> : <ToggleLeft className="size-4 text-muted-foreground" />}
                    </Button>
                    <Button variant="ghost" size="icon-sm" className="text-destructive" onClick={() => {
                      if (!confirm("Delete this user?")) return;
                      deleteUser(u._id, { onSuccess: () => toast.success("Deleted"), onError: () => toast.error("Failed") });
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

export default AdminUsers;
