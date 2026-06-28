import { Trash2, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useAdminApplications, useDeleteAdminApplication, useAdminContacts, useToggleContactResolved, useDeleteAdminContact } from "../../../api/profileServices";
import toast from "react-hot-toast";

const STATUS_COLORS = {
  pending: "secondary", reviewed: "outline", shortlisted: "default", rejected: "destructive", accepted: "default",
};

export const AdminApplications = () => {
  const { data, isPending } = useAdminApplications();
  const { mutate: deleteApp } = useDeleteAdminApplication();
  const applications = data?.applications || [];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Manage Applications</h1>
        <Badge variant="secondary">{applications.length}</Badge>
      </div>
      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              {["Job", "Applicant", "Email", "Status", "Date", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isPending ? (
              <tr><td colSpan={6} className="py-10 text-center"><Spinner className="mx-auto" /></td></tr>
            ) : applications.length === 0 ? (
              <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">No applications</td></tr>
            ) : applications.map((a) => (
              <tr key={a._id} className="hover:bg-muted/20">
                <td className="px-4 py-3 font-medium max-w-40 truncate">{a.job?.title}</td>
                <td className="px-4 py-3">{a.applicant?.first_name} {a.applicant?.last_name}</td>
                <td className="px-4 py-3 text-muted-foreground">{a.contact_email}</td>
                <td className="px-4 py-3"><Badge variant={STATUS_COLORS[a.status]} className="capitalize">{a.status}</Badge></td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(a.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <Button variant="ghost" size="icon-sm" className="text-destructive" onClick={() => {
                    if (!confirm("Delete this application?")) return;
                    deleteApp(a._id, { onSuccess: () => toast.success("Deleted"), onError: () => toast.error("Failed") });
                  }}><Trash2 className="size-4" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminContacts = () => {
  const { data, isPending } = useAdminContacts();
  const { mutate: toggleResolved } = useToggleContactResolved();
  const { mutate: deleteContact } = useDeleteAdminContact();
  const contacts = data?.contacts || [];

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">Manage Contacts</h1>
        <Badge variant="secondary">{contacts.length}</Badge>
      </div>
      <div className="border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              {["Name", "Email", "Subject", "Status", "Date", "Actions"].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {isPending ? (
              <tr><td colSpan={6} className="py-10 text-center"><Spinner className="mx-auto" /></td></tr>
            ) : contacts.length === 0 ? (
              <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">No messages</td></tr>
            ) : contacts.map((c) => (
              <tr key={c._id} className="hover:bg-muted/20">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{c.email}</td>
                <td className="px-4 py-3 max-w-40 truncate">{c.subject}</td>
                <td className="px-4 py-3"><Badge variant={c.is_resolved ? "default" : "secondary"}>{c.is_resolved ? "Resolved" : "Open"}</Badge></td>
                <td className="px-4 py-3 text-muted-foreground">{new Date(c.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon-sm" onClick={() => toggleResolved(c._id, {
                      onSuccess: () => toast.success("Updated"), onError: () => toast.error("Failed"),
                    })}><CheckCircle className="size-4 text-green-600" /></Button>
                    <Button variant="ghost" size="icon-sm" className="text-destructive" onClick={() => {
                      if (!confirm("Delete this message?")) return;
                      deleteContact(c._id, { onSuccess: () => toast.success("Deleted"), onError: () => toast.error("Failed") });
                    }}><Trash2 className="size-4" /></Button>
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
