import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { APP_PATH } from '../config/paths.js';

export class RegisterPage extends BasePage {
  protected readonly path = `${APP_PATH}/register`;
  protected readonly loadedLocator: Locator;

  private readonly emailInput: Locator;
  private readonly nameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly confirmPasswordInput: Locator;
  private readonly submitButton: Locator;
  private readonly successMessage: Locator;
  private readonly postRegistrationLoginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.loadedLocator = page.getByRole('heading', { name: 'Register' });
    this.emailInput = page.getByLabel('Email address');
    this.nameInput = page.getByLabel('Name');
    this.passwordInput = page.getByLabel('Password', { exact: true });
    this.confirmPasswordInput = page.getByTestId('register-confirm-password');
    this.submitButton = page.getByRole('button', { name: 'Register' });
    this.successMessage = page.getByText('User account created successfully');
    this.postRegistrationLoginLink = page.getByRole('link', { name: /log in/i });
  }

  async register(name: string, email: string, password: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
    await this.submitButton.click();
  }

  async expectRegistrationSuccess(): Promise<void> {
    await expect(this.successMessage).toBeVisible();
  }

  async navigateToLoginAfterRegistration(): Promise<void> {
    await this.postRegistrationLoginLink.click();
  }
}
