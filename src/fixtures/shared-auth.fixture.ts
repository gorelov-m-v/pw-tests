import { readFile } from 'fs/promises';
import { test as combinedTest, expect } from './combined.fixture.js';
import { CREDENTIALS_FILE } from '../config/paths.js';
import type { Credentials } from '../types/index.js';

export { expect };

let cachedCredentials: Credentials | null = null;

async function readCredentials(): Promise<Credentials> {
  if (cachedCredentials) return cachedCredentials;

  let raw: string;
  try {
    raw = await readFile(CREDENTIALS_FILE, 'utf-8');
  } catch {
    throw new Error(
      `Cannot read ${CREDENTIALS_FILE}. ` +
        'Make sure the "setup" project runs before this test (dependencies in playwright.config.ts).',
    );
  }

  cachedCredentials = JSON.parse(raw) as Credentials;
  return cachedCredentials;
}

export const testWithSharedAuth = combinedTest.extend<{ _sharedAuth: void }>({
  _sharedAuth: [
    async ({ usersApi, notesApi }, use) => {
      const { token } = await readCredentials();
      usersApi.setToken(token);
      notesApi.setToken(token);

      await use();

      notesApi.silent = true;
      await notesApi.removeAll().catch(() => {});
    },
    { auto: true },
  ],
});
