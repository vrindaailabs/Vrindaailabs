export type EmploymentStatus = "ACTIVE" | "INACTIVE" | "ON_LEAVE" | "RESIGNED";
export type EmploymentType = "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN" | "CONSULTANT";

export interface Employee {
  id: number;
  employeeCode: string;
  fullName: string;
  email: string;
  phone: string | null;
  department: string;
  designation: string;
  employmentType: EmploymentType;
  status: EmploymentStatus;
  joiningDate: string;
  location: string | null;
  managerName: string | null;
  notes: string | null;
  userAccountId: number | null;
  userAccountEmail: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeRequest {
  employeeCode: string;
  fullName: string;
  email: string;
  phone: string | null;
  department: string;
  designation: string;
  employmentType: EmploymentType;
  status: EmploymentStatus;
  joiningDate: string;
  location: string | null;
  managerName: string | null;
  notes: string | null;
  userAccountId: number | null;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}
