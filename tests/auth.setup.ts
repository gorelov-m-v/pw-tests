import { test as setup } from '@playwright/test';
import { mkdir, writeFile } from 'fs/promises';
import { dirname } from 'path';
import { env } from '@config/env.js';
import { AUTH_FILE, CREDENTIALS_FILE } from '@config/paths.js';
import { generateUser } from '@helpers/test-data.js';
import { expectSuccess } from '@helpers/api-assert.js';
import { UsersApi } from '@api/users.api.js';
import { LoginPage } from '@pages/login.page.js';
import { NotesPage } from '@pages/notes.page.js';

setup('создание аутентифицированного пользователя', async ({ playwright, page }) => {
  const api = await playwright.request.newContext({ baseURL: env.API_BASE_URL });
  const usersApi = new UsersApi(api);

  const user = generateUser();

  const regRes = await usersApi.register(user);
  expectSuccess(regRes, 'Registration failed');

  const loginRes = await usersApi.login({ email: user.email, password: user.password });
  expectSuccess(loginRes, 'API login failed');

  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(user.email, user.password);

  const notesPage = new NotesPage(page);
  await notesPage.expectLoaded();

  await mkdir(dirname(AUTH_FILE), { recursive: true });
  await page.context().storageState({ path: AUTH_FILE });
  await writeFile(
    CREDENTIALS_FILE,
    JSON.stringify({
      email: user.email,
      password: user.password,
      token: loginRes.data.token,
    }),
  );

  await api.dispose();
});
