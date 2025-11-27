"use client";
import create from "zustand";
import { BasicInfo, Details, Role } from "@shared";

type FormState = {
  role: Role;
  basicInfo: BasicInfo;
  details: Partial<Details>;
  setRole: (r: Role) => void;
  setBasicInfo: (p: Partial<BasicInfo>) => void;
  setDetails: (p: Partial<Details>) => void;
  resetForRole: (r?: Role) => void;
};

const initialBasic: BasicInfo = {
  fullName: "",
  email: "",
  departmentId: null,
  departmentName: "",
  employeeId: "",
  photoBase64: null,
  notes: "",
  createdAt: "",
};

export const useFormStore = create<FormState>((set) => ({
  role: "admin",
  basicInfo: initialBasic,
  details: {},
  setRole: (r) => set({ role: r }),
  setBasicInfo: (p) => set((s) => ({ basicInfo: { ...s.basicInfo, ...p } })),
  setDetails: (p) => set((s) => ({ details: { ...s.details, ...p } })),
  resetForRole: (r = "admin") =>
    set({ role: r, basicInfo: initialBasic, details: {} }),
}));
