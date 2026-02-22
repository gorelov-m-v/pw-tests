import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';

export class UploadPage extends BasePage {
  protected readonly path = '/upload';
  protected readonly loadedLocator: Locator;

  private readonly fileInput: Locator;
  private readonly uploadButton: Locator;

  constructor(page: Page) {
    super(page);
    this.fileInput = page.getByTestId('file-input');
    this.uploadButton = page.getByTestId('file-submit');
    this.loadedLocator = this.uploadButton;
  }

  async setFile(file: { name: string; mimeType: string; buffer: Buffer }): Promise<void> {
    await this.fileInput.setInputFiles(file);
  }

  async submit(): Promise<void> {
    await this.uploadButton.click();
  }

  async expectSuccess(): Promise<void> {
    await expect(this.page.getByRole('heading', { name: 'File Uploaded!' })).toBeVisible();
  }

  async expectUploadedFilename(originalName: string): Promise<void> {
    const filenameText = this.page.locator('#uploaded-files p');
    await expect(filenameText).toContainText(originalName);
    await expect(filenameText).toContainText(/\d+_.+/);
  }

  async expectError(text: string | RegExp): Promise<void> {
    await expect(this.page.getByText(text)).toBeVisible();
  }

  async expectNoRedirect(): Promise<void> {
    await expect(this.page).toHaveURL(/\/upload/);
  }
}
