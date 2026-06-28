import { Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import { Toaster } from "react-hot-toast";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./layouts/ProtectedRoute";

import HomePage from "./components/pages/HomePage";
import JobListingsPage from "./components/pages/JobListingsPage";
import JobDetailPage from "./components/pages/JobDetailPage";
import ApplyJobPage from "./components/pages/ApplyJobPage";
import SeekerDashboard from "./components/pages/SeekerDashboard";
import SeekerProfilePage from "./components/pages/SeekerProfilePage";
import EmployerDashboard from "./components/pages/EmployerDashboard";
import EmployerProfilePage from "./components/pages/EmployerProfilePage";
import EmployerApplicationsPage from "./components/pages/EmployerApplicationsPage"; // ← new
import PostJobPage from "./components/pages/PostJobPage";
import AboutPage from "./components/pages/AboutPage";
import ContactPage from "./components/pages/ContactPage";
import ChooseRolePage from "./components/pages/ChooseRolePage";

import AdminDashboard from "./components/pages/admin/AdminDashboard";
import AdminUsers from "./components/pages/admin/AdminUsers";
import AdminJobs from "./components/pages/admin/AdminJobs";
import { AdminApplications, AdminContacts } from "./components/pages/admin/AdminApplicationsContacts";

import useAuthStore from "./zustand/useAuth";

const App = () => {
  const { fetchCurrentUser } = useAuthStore();
  useEffect(() => { fetchCurrentUser(); }, []);

  return (
    <>
      <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
      <Routes>
        {/* Main layout - public + role-protected pages */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobListingsPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/choose-role" element={<ChooseRolePage />} />

          {/* Seeker pages */}
          <Route path="/jobs/:id/apply" element={
            <ProtectedRoute userType="seeker"><ApplyJobPage /></ProtectedRoute>
          } />
          <Route path="/seeker/dashboard" element={
            <ProtectedRoute userType="seeker"><SeekerDashboard /></ProtectedRoute>
          } />
          <Route path="/seeker/profile" element={
            <ProtectedRoute userType="seeker"><SeekerProfilePage /></ProtectedRoute>
          } />

          {/* Employer pages */}
          <Route path="/employer/dashboard" element={
            <ProtectedRoute userType="employer"><EmployerDashboard /></ProtectedRoute>
          } />
          <Route path="/employer/profile" element={
            <ProtectedRoute userType="employer"><EmployerProfilePage /></ProtectedRoute>
          } />
          <Route path="/employer/post-job" element={
            <ProtectedRoute userType="employer"><PostJobPage /></ProtectedRoute>
          } />
          <Route path="/employer/edit-job/:id" element={
            <ProtectedRoute userType="employer"><PostJobPage /></ProtectedRoute>
          } />
          {/* ↓ NEW: Full applications page per job */}
          <Route path="/employer/jobs/:jobId/applications" element={
            <ProtectedRoute userType="employer"><EmployerApplicationsPage /></ProtectedRoute>
          } />
        </Route>

        {/* Admin layout */}
        <Route path="/dashboard" element={<AdminLayout />}>
          <Route path="main" element={<AdminDashboard />} />
          <Route path="jobs" element={<AdminJobs />} />
          <Route path="applications" element={<AdminApplications />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="contacts" element={<AdminContacts />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={
          <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
            <h1 className="text-6xl font-bold text-primary">404</h1>
            <p className="text-xl text-muted-foreground">Page not found</p>
            <a href="/" className="text-primary hover:underline">Go home</a>
          </div>
        } />
      </Routes>
    </>
  );
};

export default App;
