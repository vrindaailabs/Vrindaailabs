import api from "@/lib/api/axios";

import type {
  ServiceRequest,
  ServiceResponse,
  ServiceListResponse,
} from "@/types/service";

class ServiceService {
  /**
   * Get all services.
   *
   * Admin uses this endpoint to manage
   * both active and inactive services.
   */
  async getAll(): Promise<ServiceListResponse> {
    const response =
      await api.get<ServiceListResponse>(
        "/services"
      );

    return response.data;
  }

  /**
   * Get a service by ID.
   */
  async getById(
    id: number
  ): Promise<ServiceResponse> {
    const response =
      await api.get<ServiceResponse>(
        `/services/${id}`
      );

    return response.data;
  }

  /**
   * Create a service.
   */
  async create(
    request: ServiceRequest
  ): Promise<ServiceResponse> {
    const response =
      await api.post<ServiceResponse>(
        "/services",
        request
      );

    return response.data;
  }

  /**
   * Update a service.
   */
  async update(
    id: number,
    request: ServiceRequest
  ): Promise<ServiceResponse> {
    const response =
      await api.put<ServiceResponse>(
        `/services/${id}`,
        request
      );

    return response.data;
  }

  /**
   * Delete a service.
   */
  async delete(
    id: number
  ): Promise<void> {
    await api.delete(
      `/services/${id}`
    );
  }
}

export const serviceService =
  new ServiceService();

export default serviceService;