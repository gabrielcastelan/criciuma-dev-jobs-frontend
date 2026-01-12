import { Injectable } from '@angular/core';

import { ApiError } from '../models/api-error.model';

@Injectable({ providedIn: 'root' })
export class HttpService {
  private readonly baseUrl = '/api';
  private readonly defaultHeaders = {
    'Content-Type': 'application/json'
  };

  async get<T>(path: string, init?: RequestInit): Promise<T> {
    return this.request<T>(path, { method: 'GET', ...init });
  }

  async post<T, B = unknown>(path: string, body: B, init?: RequestInit): Promise<T> {
    return this.request<T>(path, {
      method: 'POST',
      body: JSON.stringify(body),
      ...init
    });
  }

  async put<T, B = unknown>(path: string, body: B, init?: RequestInit): Promise<T> {
    return this.request<T>(path, {
      method: 'PUT',
      body: JSON.stringify(body),
      ...init
    });
  }

  async patch<T, B = unknown>(path: string, body: B, init?: RequestInit): Promise<T> {
    return this.request<T>(path, {
      method: 'PATCH',
      body: JSON.stringify(body),
      ...init
    });
  }

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      headers: this.defaultHeaders,
      ...init
    });

    if (!response.ok) {
      throw await this.buildError(response);
    }

    return (await response.json()) as T;
  }

  private async buildError(response: Response): Promise<ApiError> {
    const fallback: ApiError = {
      status: response.status,
      message: response.statusText
    };

    try {
      const parsed = (await response.json()) as Partial<ApiError>;
      return { ...fallback, ...parsed };
    } catch {
      return fallback;
    }
  }
}

