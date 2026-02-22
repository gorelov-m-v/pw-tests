import type { Locator, Page } from '@playwright/test';

export abstract class BasePage {
  protected abstract readonly path: string;
  protected abstract readonly loadedLocator: Locator;

  constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
    await this.loadedLocator.waitFor();
  }

  async reload(): Promise<void> {
    await this.page.reload();
    await this.loadedLocator.waitFor();
  }
}
