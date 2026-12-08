// export type CandidateStatus =
//   | "APPLIED"
//   | "SHORTLISTED"
//   | "INTERVIEW"
//   | "SELECTED"
//   | "HIRED"
//   | "REJECTED";

// export interface CareerApplication {
//   id: number;
//   fullName: string;
//   email: string;
//   phoneNumber: string;
//   jobTitle: string;
//   experience: string;
//   currentCompany: string;
//   currentCTC: string;
//   expectedCTC: string;
//   noticePeriod: string;
//   resumeFileName: string;
//   coverLetter: string;
//   candidateStatus: CandidateStatus;
//   appliedAt: string;
// }

// export interface UpdateCandidateStatusRequest {
//   candidateStatus: CandidateStatus;
// }
export type {
  CandidateStatus,
  CareerApplication,
  UpdateCandidateStatusRequest,
  CareerApplicationResponse,
  CareerApplicationListResponse,
} from "./career";