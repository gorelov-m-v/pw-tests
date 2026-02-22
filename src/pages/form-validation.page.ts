import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';

export const PaymentMethod = {
  CashOnDelivery: 'cashondelivery',
  Card: 'card',
} as const;

export type PaymentMethodValue = (typeof PaymentMethod)[keyof typeof PaymentMethod];

export const FieldId = {
  ContactName: 'validationCustom01',
  ContactNumber: 'validationCustom05',
  PaymentMethod: 'validationCustom04',
} as const;

export const ValidationError = {
  ContactName: 'Please enter your Contact name.',
  ContactNumber: 'Please provide your Contact number.',
  PickupDate: 'Please provide valid Date.',
  PaymentMethod: 'Please select the Paymeny Method.',
} as const;

export interface FormData {
  contactName?: string;
  contactNumber?: string;
  pickupDate?: string;
  paymentMethod?: PaymentMethodValue;
}

export class FormValidationPage extends BasePage {
  protected readonly path = '/form-validation';
  protected readonly loadedLocator: Locator;

  private readonly contactNameInput: Locator;
  private readonly contactNumberInput: Locator;
  private readonly pickupDateInput: Locator;
  private readonly paymentMethodSelect: Locator;
  private readonly registerButton: Locator;

  constructor(page: Page) {
    super(page);
    this.loadedLocator = page.getByRole('button', { name: 'Register' });
    this.contactNameInput = page.getByRole('textbox', { name: 'Contact Name' });
    this.contactNumberInput = page.getByRole('textbox', { name: 'Contact number' });
    this.pickupDateInput = page.locator('input[name="pickupdate"]');
    this.paymentMethodSelect = page.getByRole('combobox', { name: 'Payment Method' });
    this.registerButton = this.loadedLocator;
  }

  async fillForm(data: FormData): Promise<void> {
    if (data.contactName !== undefined) await this.contactNameInput.fill(data.contactName);
    if (data.contactNumber !== undefined) await this.contactNumberInput.fill(data.contactNumber);
    if (data.pickupDate !== undefined) await this.pickupDateInput.fill(data.pickupDate);
    if (data.paymentMethod !== undefined)
      await this.paymentMethodSelect.selectOption(data.paymentMethod);
  }

  async submit(): Promise<void> {
    await this.registerButton.click();
  }

  async clearContactName(): Promise<void> {
    await this.contactNameInput.clear();
  }

  async expectErrorVisible(error: string): Promise<void> {
    await expect(this.page.getByText(error)).toBeVisible();
  }

  async expectFieldValid(fieldId: string): Promise<void> {
    const feedback = this.page.locator(`#${fieldId} ~ .valid-feedback, [for="${fieldId}"] ~ .valid-feedback`).first();
    await expect(feedback).toBeVisible();
    await expect(feedback).toHaveText('Looks good!');
  }

  async expectFormValidated(): Promise<void> {
    await expect(this.page.locator('form.was-validated')).toBeVisible();
  }

  async expectConfirmationPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/form-confirmation/);
    await expect(this.page.getByText('Thank you for validating your ticket')).toBeVisible();
  }

  async expectNoRedirect(): Promise<void> {
    await expect(this.page).toHaveURL(/\/form-validation/);
  }

  async expectPaymentOptions(expected: PaymentMethodValue[]): Promise<void> {
    const actual: string[] = await this.paymentMethodSelect.locator('option').evaluateAll<string[], HTMLOptionElement>(
      (opts) => opts.map(o => o.value).filter(v => v !== ''),
    );
    expect(actual).toEqual(expected);
  }
}
