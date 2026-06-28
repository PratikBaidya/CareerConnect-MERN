import { Outlet, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import AdminSidebar from "../components/admin/AdminSidebar";
import useAuthStore from "../zustand/useAuth";

const AdminLayout = () => {
  const { isAuthenticated, user, fetchCurrentUser } = useAuthStore();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    fetchCurrentUser().finally(() => setChecking(false));
  }, []);

  if (checking) return (
    <div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">
      Checking permissions…
    </div>
  );

  if (!isAuthenticated || user?.role !== "admin") return <Navigate to="/" replace />;

  return (
    <div className="flex min-h-screen bg-muted/20">
      <AdminSidebar />
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
