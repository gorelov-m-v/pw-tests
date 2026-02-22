import { test as base } from './base.fixture.js';
import { FormValidationPage } from '../pages/form-validation.page.js';
import { AutocompletePage } from '../pages/autocomplete.page.js';
import { DragDropPage } from '../pages/drag-drop.page.js';
import { UploadPage } from '../pages/upload.page.js';

interface PracticeFixtures {
  formValidationPage: FormValidationPage;
  autocompletePage: AutocompletePage;
  dragDropPage: DragDropPage;
  uploadPage: UploadPage;
}

export const test = base.extend<PracticeFixtures>({
  formValidationPage: async ({ page }, use) => {
    await use(new FormValidationPage(page));
  },

  autocompletePage: async ({ page }, use) => {
    await use(new AutocompletePage(page));
  },

  dragDropPage: async ({ page }, use) => {
    await use(new DragDropPage(page));
  },

  uploadPage: async ({ page }, use) => {
    await use(new UploadPage(page));
  },
});

export { expect } from '@playwright/test';
