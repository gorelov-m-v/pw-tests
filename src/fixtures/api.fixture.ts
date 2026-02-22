import { test as base, type APIRequestContext } from '@playwright/test';
import { UsersApi } from '../api/users.api.js';
import { NotesApi } from '../api/notes.api.js';
import { env } from '../config/env.js';

export interface ApiFixtures {
  usersApi: UsersApi;
  notesApi: NotesApi;
}

interface InternalApiFixtures {
  apiContext: APIRequestContext;
}

export const test = base.extend<ApiFixtures & InternalApiFixtures>({
  apiContext: async ({ playwright }, use) => {
    const ctx = await playwright.request.newContext({ baseURL: env.API_BASE_URL });
    await use(ctx);
    await ctx.dispose();
  },

  usersApi: async ({ apiContext }, use) => {
    await use(new UsersApi(apiContext));
  },

  notesApi: async ({ apiContext }, use) => {
    await use(new NotesApi(apiContext));
  },
});

export { expect } from '@playwright/test';
