import { Navigate } from "react-router-dom";
import useAuthStore from "../zustand/useAuth";
import useAuthMode from "../zustand/useAuthMode";
import { useEffect } from "react";

// userType: "seeker" | "employer" | null (any authenticated user)
const ProtectedRoute = ({ children, userType = null }) => {
  const { isAuthenticated, user } = useAuthStore();
  const { setOpen } = useAuthMode();

  useEffect(() => {
    if (!isAuthenticated) setOpen(true);
  }, [isAuthenticated]);

  if (!isAuthenticated) return <Navigate to="/" replace />;
  if (user?.needs_role_selection) return <Navigate to="/choose-role" replace />;
  if (userType && user?.user_type !== userType) return <Navigate to="/" replace />;
  return children;
};

export default ProtectedRoute;
