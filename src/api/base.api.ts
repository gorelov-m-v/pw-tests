import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { ApiEnvelope } from '../types/index.js';
import { attachHttp } from '../helpers/http-attach.js';

export type RequestBody = { form: Record<string, string | number | boolean> } | { data: unknown };

export class BaseApi {
  private token: string | null = null;
  silent = false;

  constructor(protected readonly request: APIRequestContext) {}

  setToken(token: string): void {
    this.token = token;
  }

  getToken(): string | null {
    return this.token;
  }

  private relative(path: string): string {
    return path.startsWith('/') ? path.slice(1) : path;
  }

  private headers(): Record<string, string> {
    const h: Record<string, string> = { Accept: 'application/json' };
    if (this.token) h['x-auth-token'] = this.token;
    return h;
  }

  private bodyOptions(body?: RequestBody): { form?: Record<string, string | number | boolean>; data?: unknown } {
    if (!body) return {};
    if ('form' in body) return { form: body.form };
    return { data: body.data };
  }

  private async json<T>(
    response: APIResponse,
    method: string,
    path: string,
    requestHeaders: Record<string, string>,
    startMs: number,
    body?: RequestBody,
  ): Promise<ApiEnvelope<T>> {
    const text = await response.text();
    const elapsed = Date.now() - startMs;

    let parsed: ApiEnvelope<T>;
    try {
      parsed = JSON.parse(text) as ApiEnvelope<T>;
    } catch {
      throw new Error(
        `${method} ${path} returned non-JSON (${response.status()}): ${text.slice(0, 200)}`,
      );
    }

    if (!this.silent) {
      await attachHttp({
        method,
        url: response.url(),
        headers: requestHeaders,
        body,
        status: response.status(),
        elapsed,
        response: parsed,
      });
    }

    return parsed;
  }

  async get<T = unknown>(path: string): Promise<ApiEnvelope<T>> {
    const h = this.headers();
    const start = Date.now();
    const response = await this.request.get(this.relative(path), { headers: h });
    return this.json<T>(response, 'GET', path, h, start);
  }

  async post<T = unknown>(path: string, body?: RequestBody): Promise<ApiEnvelope<T>> {
    const h = this.headers();
    const start = Date.now();
    const response = await this.request.post(this.relative(path), {
      headers: h,
      ...this.bodyOptions(body),
    });
    return this.json<T>(response, 'POST', path, h, start, body);
  }

  async put<T = unknown>(path: string, body?: RequestBody): Promise<ApiEnvelope<T>> {
    const h = this.headers();
    const start = Date.now();
    const response = await this.request.put(this.relative(path), {
      headers: h,
      ...this.bodyOptions(body),
    });
    return this.json<T>(response, 'PUT', path, h, start, body);
  }

  async patch<T = unknown>(path: string, body?: RequestBody): Promise<ApiEnvelope<T>> {
    const h = this.headers();
    const start = Date.now();
    const response = await this.request.patch(this.relative(path), {
      headers: h,
      ...this.bodyOptions(body),
    });
    return this.json<T>(response, 'PATCH', path, h, start, body);
  }

  async delete<T = unknown>(path: string): Promise<ApiEnvelope<T>> {
    const h = this.headers();
    const start = Date.now();
    const response = await this.request.delete(this.relative(path), { headers: h });
    return this.json<T>(response, 'DELETE', path, h, start);
  }
}
