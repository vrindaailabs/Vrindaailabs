import api from "@/lib/api/axios";
import type { ApiEnvelope, Employee, EmployeeRequest } from "@/types/employee";

export const employeeService = {
  async getAll(): Promise<ApiEnvelope<Employee[]>> {
    const response = await api.get<ApiEnvelope<Employee[]>>("/employees");
    return response.data;
  },

  async getById(id: number): Promise<ApiEnvelope<Employee>> {
    const response = await api.get<ApiEnvelope<Employee>>(`/employees/${id}`);
    return response.data;
  },

  async create(request: EmployeeRequest): Promise<ApiEnvelope<Employee>> {
    const response = await api.post<ApiEnvelope<Employee>>("/employees", request);
    return response.data;
  },

  async update(id: number, request: EmployeeRequest): Promise<ApiEnvelope<Employee>> {
    const response = await api.put<ApiEnvelope<Employee>>(`/employees/${id}`, request);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/employees/${id}`);
  },
};
