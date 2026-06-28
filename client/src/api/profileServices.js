import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiRequest from "../utils/apiRequest";
import useAuthStore from "../zustand/useAuth";

// ── Profile ───────────────────────────────────────────────────
export const useProfile = () => {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => (await apiRequest.get("/profile/me")).data,
    enabled: isAuthenticated,
  });
};

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data) => {
      const form = new FormData();
      Object.entries(data).forEach(([k, v]) => v !== undefined && form.append(k, v));
      return (await apiRequest.patch("/profile/me", form, {
        headers: { "Content-Type": "multipart/form-data" },
      })).data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
};

// ── Admin ─────────────────────────────────────────────────────
export const useAdminStats = () =>
  useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => (await apiRequest.get("/admin/stats")).data,
  });

export const useAdminUsers = () =>
  useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => (await apiRequest.get("/admin/users")).data,
  });

export const useAdminJobs = ({ page = 1, search = "" } = {}) =>
  useQuery({
    queryKey: ["admin-jobs", page, search],
    queryFn: async () =>
      (await apiRequest.get("/admin/jobs", { params: { page, search } })).data,
  });

export const useAdminApplications = ({ page = 1, status = "" } = {}) =>
  useQuery({
    queryKey: ["admin-applications", page, status],
    queryFn: async () =>
      (await apiRequest.get("/admin/applications", { params: { page, status } })).data,
  });

export const useAdminContacts = () =>
  useQuery({
    queryKey: ["admin-contacts"],
    queryFn: async () => (await apiRequest.get("/admin/contacts")).data,
  });

export const useToggleUserStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await apiRequest.patch(`/admin/users/${id}/toggle`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-users"] }),
  });
};

export const useDeleteAdminUser = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await apiRequest.delete(`/admin/users/${id}`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-users"] }),
  });
};

export const useToggleJobStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await apiRequest.patch(`/admin/jobs/${id}/toggle`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-jobs"] }),
  });
};

export const useDeleteAdminJob = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await apiRequest.delete(`/admin/jobs/${id}`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-jobs"] }),
  });
};

export const useToggleContactResolved = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await apiRequest.patch(`/admin/contacts/${id}/toggle`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-contacts"] }),
  });
};

export const useDeleteAdminContact = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await apiRequest.delete(`/admin/contacts/${id}`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-contacts"] }),
  });
};

export const useDeleteAdminApplication = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await apiRequest.delete(`/admin/applications/${id}`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-applications"] }),
  });
};
