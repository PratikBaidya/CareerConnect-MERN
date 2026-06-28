import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiRequest from "../utils/apiRequest";
import useAuthStore from "../zustand/useAuth";

// ── Job Listings ──────────────────────────────────────────────
export const useJobs = ({ page=1, search="", category="", job_type="", location="", min_salary="", sort="" } = {}) =>
  useQuery({
    queryKey: ["jobs", page, search, category, job_type, location, min_salary, sort],
    queryFn: async () => {
      const params = {};
      if (page) params.page = page;
      if (search) params.search = search;
      if (category) params.category = category;
      if (job_type) params.job_type = job_type;
      if (location) params.location = location;
      if (min_salary) params.min_salary = min_salary;
      if (sort) params.sort = sort;
      return (await apiRequest.get("/jobs", { params })).data;
    },
  });

export const useJob = (id) =>
  useQuery({
    queryKey: ["job", id],
    queryFn: async () => (await apiRequest.get(`/jobs/${id}`)).data,
    enabled: !!id,
  });

// ── Employer Job CRUD ─────────────────────────────────────────
export const usePostJob = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data) => (await apiRequest.post("/jobs", data)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["jobs"] }),
  });
};

export const useUpdateJob = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }) => (await apiRequest.patch(`/jobs/${id}`, data)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["jobs"] }),
  });
};

export const useDeleteJob = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id) => (await apiRequest.delete(`/jobs/${id}`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["jobs"] }),
  });
};

// ── Applications ──────────────────────────────────────────────
export const useApplyJob = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ jobId, data }) => {
      const form = new FormData();
      Object.entries(data).forEach(([k, v]) => form.append(k, v));
      return (await apiRequest.post(`/jobs/${jobId}/apply`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      })).data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-applications"] });
      qc.invalidateQueries({ queryKey: ["job-applications"] });
    },
  });
};

export const useSaveJob = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (jobId) => (await apiRequest.post(`/jobs/${jobId}/save`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["saved-jobs"] }),
  });
};

export const useSavedJobs = () => {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ["saved-jobs"],
    queryFn: async () => (await apiRequest.get("/jobs/saved")).data,
    enabled: isAuthenticated,
  });
};

export const useMyApplications = () => {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ["my-applications"],
    queryFn: async () => (await apiRequest.get("/applications/my")).data,
    enabled: isAuthenticated,
  });
};

export const useJobApplications = (jobId) => {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ["job-applications", jobId],
    queryFn: async () => (await apiRequest.get(`/jobs/${jobId}/applications`)).data,
    enabled: isAuthenticated && !!jobId,
  });
};

export const useUpdateApplicationStatus = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ appId, status }) =>
      (await apiRequest.patch(`/applications/${appId}/status`, { status })).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["job-applications"] }),
  });
};

export const useEmployerJobs = () => {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ["employer-jobs"],
    queryFn: async () => (await apiRequest.get("/jobs/my")).data,
    enabled: isAuthenticated,
  });
};
