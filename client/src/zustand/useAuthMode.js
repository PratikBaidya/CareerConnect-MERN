import { create } from "zustand";

const useAuthMode = create((set) => ({
  mode: "signIn", // signIn | signUp | otp
  email: "",
  open: false,
  setMode: (mode) => set({ mode }),
  setEmail: (email) => set({ email }),
  setOpen: (open) => set({ open }),
}));

export default useAuthMode;
