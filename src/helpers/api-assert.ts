import { expect } from '@playwright/test';
import type { ApiEnvelope } from '../types/index.js';

export function expectSuccess<T>(
  response: ApiEnvelope<T>,
  message?: string,
): asserts response is Extract<ApiEnvelope<T>, { success: true }> {
  expect(response.success, message ?? `API call failed: ${response.message}`).toBe(true);
}
