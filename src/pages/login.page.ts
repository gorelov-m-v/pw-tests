import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { APP_PATH } from '../config/paths.js';

export class LoginPage extends BasePage {
  protected readonly path = `${APP_PATH}/login`;
  protected readonly loadedLocator: Locator;

  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;
  constructor(page: Page) {
    super(page);
    this.loadedLocator = page.getByRole('heading', { name: 'Login' });
    this.emailInput = page.getByLabel('Email address');
    this.passwordInput = page.getByLabel('Password');
    this.submitButton = page.getByRole('button', { name: 'Login' });
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectLoginHeading(): Promise<void> {
    await expect(this.loadedLocator).toBeVisible();
  }

  async expectErrorMessage(text: string): Promise<void> {
    await expect(this.page.getByText(text)).toBeVisible();
  }
}
