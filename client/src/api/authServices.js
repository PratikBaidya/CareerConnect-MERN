import { useMutation } from "@tanstack/react-query";
import apiRequest from "../utils/apiRequest";

export const useRegisterUser = () =>
  useMutation({
    mutationFn: async (data) => (await apiRequest.post("/auth/register", data)).data,
  });

export const useEmailVerifyToken = () =>
  useMutation({
    mutationFn: async (data) => (await apiRequest.post("/auth/verify-token", data)).data,
  });

export const useLoginUser = () =>
  useMutation({
    mutationFn: async (data) => (await apiRequest.post("/auth/login", data)).data,
  });

export const useLogoutUser = () =>
  useMutation({
    mutationFn: async () => (await apiRequest.post("/auth/logout")).data,
  });

export const useSelectRole = () =>
  useMutation({
    mutationFn: async (data) => (await apiRequest.patch("/auth/select-role", data)).data,
  });
