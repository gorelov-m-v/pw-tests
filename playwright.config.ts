import { defineConfig } from '@playwright/test';
import { env } from './src/config/env.js';
import { AUTH_FILE } from './src/config/paths.js';

export default defineConfig({
  testDir: './tests',
  globalSetup: './src/config/global-setup.ts',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }], ['allure-playwright', { detail: false }]],

  use: {
    baseURL: env.BASE_URL,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      teardown: 'teardown',
    },
    {
      name: 'teardown',
      testMatch: /auth\.teardown\.ts/,
    },

    {
      name: 'e2e',
      testMatch: /.*\.spec\.ts/,
      testIgnore: /practice\//,
      use: { storageState: AUTH_FILE },
      dependencies: ['setup'],
    },

    {
      name: 'practice',
      testDir: './tests/practice',
      testMatch: /.*\.spec\.ts/,
    },
  ],
});
