import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { RegisterPage } from '../pages/register.page.js';
import { NotesPage } from '../pages/notes.page.js';

export interface PageFixtures {
  loginPage: LoginPage;
  registerPage: RegisterPage;
  notesPage: NotesPage;
}

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },

  notesPage: async ({ page }, use) => {
    await use(new NotesPage(page));
  },
});

export { expect } from '@playwright/test';
