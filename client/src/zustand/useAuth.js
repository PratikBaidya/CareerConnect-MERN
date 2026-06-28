import { create } from "zustand";
import { persist } from "zustand/middleware";
import apiRequest from "../utils/apiRequest";

const useAuthStore = create(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,

      setUser: (userData) => set({ isAuthenticated: true, user: userData }),
      clearUser: () => set({ isAuthenticated: false, user: null }),

      fetchCurrentUser: async () => {
        try {
          const response = await apiRequest.get("/auth/me");
          set({ isAuthenticated: true, user: response.data.user });
        } catch {
          set({ isAuthenticated: false, user: null });
        }
      },
    }),
    { name: "careerconnect-user" }
  )
);

export default useAuthStore;
