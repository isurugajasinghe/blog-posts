import { AxiosInstance, AxiosResponse, AxiosError } from 'axios';
import axiosInstance from './axiosConfig';
import { Result } from '@/shared/types';

export class BaseApiService {
  protected api: AxiosInstance;

  constructor(baseURL?: string) {
    this.api = axiosInstance;
    if (baseURL) {
      this.api.defaults.baseURL = baseURL;
    }
  }

  protected async get<T>(url: string, params?: Record<string, any>): Promise<Result<T>> {
    try {
      const response: AxiosResponse<T> = await this.api.get(url, { params });
      return { success: true, data: response.data };
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  protected async post<T>(url: string, data?: any, config?: any): Promise<Result<T>> {
    try {
      const response: AxiosResponse<T> = await this.api.post(url, data, config);
      return { success: true, data: response.data };
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  protected async put<T>(url: string, data?: any): Promise<Result<T>> {
    try {
      const response: AxiosResponse<T> = await this.api.put(url, data);
      return { success: true, data: response.data };
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  protected async patch<T>(url: string, data?: any): Promise<Result<T>> {
    try {
      const response: AxiosResponse<T> = await this.api.patch(url, data);
      return { success: true, data: response.data };
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  protected async delete<T>(url: string): Promise<Result<T>> {
    try {
      const response: AxiosResponse<T> = await this.api.delete(url);
      return { success: true, data: response.data };
    } catch (error) {
      return this.handleError<T>(error);
    }
  }

  private handleError<T>(error: unknown): Result<T> {
    if (error instanceof AxiosError) {
      const message = error.response?.data?.message || error.message || 'An error occurred';
      return {
        success: false,
        error: new Error(message),
      };
    }
    
    return {
      success: false,
      error: error instanceof Error ? error : new Error('Unknown error'),
    };
  }

  protected setAuthToken(token: string): void {
    this.api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    if (globalThis.window !== undefined) {
      localStorage.setItem('authToken', token);
    }
  }

  protected clearAuthToken(): void {
    delete this.api.defaults.headers.common['Authorization'];
    if (globalThis.window !== undefined) {
      localStorage.removeItem('authToken');
    }
  }
}

