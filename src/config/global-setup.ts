import { env } from './env.js';

export default async function globalSetup(): Promise<void> {
  const healthUrl = `${env.API_BASE_URL}health-check`;
  try {
    const res = await fetch(healthUrl, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) {
      throw new Error(`API health-check returned HTTP ${res.status}`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `API health-check failed (${healthUrl}): ${message}\n` +
        'Ensure the application is running and BASE_URL / API_BASE_URL are correct.',
    );
  }
}
