import { Outlet, Navigate, useLocation } from "react-router-dom";
import Navbar from "../components/pages/Navbar";
import Footer from "../components/Footer";
import useAuthStore from "../zustand/useAuth";

const MainLayout = () => {
  const { isAuthenticated, user } = useAuthStore();
  const { pathname } = useLocation();

  if (isAuthenticated && user?.needs_role_selection && pathname !== "/choose-role") {
    return <Navigate to="/choose-role" replace />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
