export type Role = "admin" | "ops";

export type BasicInfo = {
  fullName?: string;
  email?: string;
  departmentId?: number | null;
  departmentName?: string;
  employeeId?: string;
  photoBase64?: string | null;
  notes?: string;
  createdAt?: string;
};

export type Details = {
  email: string;
  role: "Ops" | "Admin" | "Engineer" | "Finance";
  location?: string;
  employmentType?: "Full-time" | "Part-time" | "Contract" | "Intern";
  notes?: string;
  photoBase64?: string | null;
  employeeId?: string;
};
