import { test as combinedTest, expect } from './combined.fixture.js';

export { expect };

export const testWithCleanup = combinedTest.extend<{
  cleanupUser: (email: string, password: string) => void;
}>({
  cleanupUser: async ({ usersApi }, use) => {
    const pending: Array<{ email: string; password: string }> = [];

    await use((email: string, password: string) => {
      pending.push({ email, password });
    });

    usersApi.silent = true;
    for (const { email, password } of pending) {
      const res = await usersApi.login({ email, password }).catch(() => null);
      if (res?.success) await usersApi.deleteAccount().catch(() => {});
    }
  },
});
