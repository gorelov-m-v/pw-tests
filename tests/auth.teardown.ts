import { test as teardown } from '@playwright/test';
import { readFile } from 'fs/promises';
import { env } from '@config/env.js';
import { CREDENTIALS_FILE } from '@config/paths.js';
import { UsersApi } from '@api/users.api.js';
import { NotesApi } from '@api/notes.api.js';
import type { Credentials } from '@typedefs/index.js';

teardown('очистка аутентифицированного пользователя', async ({ playwright }) => {
  let raw: string;
  try {
    raw = await readFile(CREDENTIALS_FILE, 'utf-8');
  } catch {
    return;

  }

  const { email, password } = JSON.parse(raw) as Credentials;

  const api = await playwright.request.newContext({ baseURL: env.API_BASE_URL });
  const usersApi = new UsersApi(api);
  const notesApi = new NotesApi(api);

  try {
    const loginRes = await usersApi.login({ email, password });
    if (!loginRes.success) return;
    notesApi.setToken(usersApi.getToken()!);

    await notesApi.removeAll();
    await usersApi.deleteAccount();
  } finally {
    await api.dispose();
  }
});
