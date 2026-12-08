import api from "@/lib/api/axios";
import type {
  CreateInterviewRequest,
  Interview,
  InterviewFeedbackRequest,
  Interviewer,
  UpdateInterviewRequest,
} from "@/types/interview";

const BASE = "/hr/interviews";

export const interviewService = {
  async getAll(): Promise<Interview[]> {
    const response = await api.get<Interview[]>(BASE);
    return response.data;
  },

  async getById(id: number): Promise<Interview> {
    const response = await api.get<Interview>(`${BASE}/${id}`);
    return response.data;
  },

  async getByCandidate(candidateId: number): Promise<Interview[]> {
    const response = await api.get<Interview[]>(`${BASE}/candidate/${candidateId}`);
    return response.data;
  },

  async getInterviewers(): Promise<Interviewer[]> {
    const response = await api.get<Interviewer[]>(`${BASE}/interviewers`);
    return response.data;
  },

  async create(request: CreateInterviewRequest): Promise<Interview> {
    const response = await api.post<Interview>(BASE, request);
    return response.data;
  },

  async update(id: number, request: UpdateInterviewRequest): Promise<Interview> {
    const response = await api.put<Interview>(`${BASE}/${id}`, request);
    return response.data;
  },

  async cancel(id: number): Promise<Interview> {
    const response = await api.patch<Interview>(`${BASE}/${id}/cancel`);
    return response.data;
  },

  async complete(id: number): Promise<Interview> {
    const response = await api.patch<Interview>(`${BASE}/${id}/complete`);
    return response.data;
  },

  async saveFeedback(id: number, request: InterviewFeedbackRequest): Promise<Interview> {
    const response = await api.put<Interview>(`${BASE}/${id}/feedback`, request);
    return response.data;
  },
};
