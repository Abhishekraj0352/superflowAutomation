import { APIRequestContext } from '@playwright/test';
import { Logger } from './Logger';

export interface ApiResponse<T = unknown> {
  status: number;
  body: T;
  headers: Record<string, string>;
}

export class ApiUtil {
  private readonly request: APIRequestContext;
  private readonly logger: Logger;

  constructor(request: APIRequestContext) {
    this.request = request;
    this.logger = new Logger('ApiUtil');
  }

  async get<T>(url: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    this.logger.debug(`GET ${url}`);
    const response = await this.request.get(url, { headers });
    return this.parseResponse<T>(response);
  }

  async post<T>(url: string, body: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    this.logger.debug(`POST ${url}`);
    const response = await this.request.post(url, { data: body, headers });
    return this.parseResponse<T>(response);
  }

  async put<T>(url: string, body: unknown, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    this.logger.debug(`PUT ${url}`);
    const response = await this.request.put(url, { data: body, headers });
    return this.parseResponse<T>(response);
  }

  async delete<T>(url: string, headers?: Record<string, string>): Promise<ApiResponse<T>> {
    this.logger.debug(`DELETE ${url}`);
    const response = await this.request.delete(url, { headers });
    return this.parseResponse<T>(response);
  }

  private async parseResponse<T>(response: Awaited<ReturnType<APIRequestContext['get']>>): Promise<ApiResponse<T>> {
    const body = await response.json().catch(() => null);
    return {
      status: response.status(),
      body: body as T,
      headers: response.headers() as Record<string, string>,
    };
  }
}
