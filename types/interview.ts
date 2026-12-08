export type InterviewRound = "TECHNICAL" | "MANAGERIAL" | "HR";
export type InterviewMode = "ONLINE" | "ONSITE" | "TELEPHONIC";
export type InterviewStatus = "SCHEDULED" | "COMPLETED" | "CANCELLED";
export type InterviewRecommendation = "STRONG_YES" | "YES" | "HOLD" | "NO";

export interface Interview {
  id: number;
  candidateId: number;
  candidateName: string;
  candidateEmail: string;
  jobTitle: string;
  interviewerId: number;
  interviewerName: string;
  interviewerEmail: string;
  round: InterviewRound;
  mode: InterviewMode;
  status: InterviewStatus;
  scheduledAt: string;
  durationMinutes: number;
  meetingLink: string | null;
  location: string | null;
  hrNotes: string | null;
  feedback: string | null;
  rating: number | null;
  recommendation: InterviewRecommendation | null;
  createdAt: string;
  updatedAt: string;
}

export interface Interviewer {
  id: number;
  fullName: string;
  email: string;
  role: "HR" | "ADMIN";
}

export interface CreateInterviewRequest {
  candidateId: number;
  interviewerId: number;
  round: InterviewRound;
  mode: InterviewMode;
  scheduledAt: string;
  durationMinutes: number;
  meetingLink: string | null;
  location: string | null;
  hrNotes: string | null;
}

export type UpdateInterviewRequest = Omit<CreateInterviewRequest, "candidateId">;

export interface InterviewFeedbackRequest {
  feedback: string;
  rating: number;
  recommendation: InterviewRecommendation;
}
