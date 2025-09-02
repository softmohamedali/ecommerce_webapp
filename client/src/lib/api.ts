import { apiRequest } from "./queryClient";

export interface ApiError {
  message: string;
  errors?: any[];
}

export class ApiClient {
  async get<T>(url: string): Promise<T> {
    const response = await apiRequest("GET", url);
    return response.json();
  }

  async post<T>(url: string, data: any): Promise<T> {
    const response = await apiRequest("POST", url, data);
    return response.json();
  }

  async put<T>(url: string, data: any): Promise<T> {
    const response = await apiRequest("PUT", url, data);
    return response.json();
  }

  async delete<T>(url: string): Promise<T> {
    const response = await apiRequest("DELETE", url);
    return response.json();
  }
}

export const api = new ApiClient();
