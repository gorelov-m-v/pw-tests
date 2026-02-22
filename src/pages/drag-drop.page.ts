import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';

export const Circle = {
  Red: 'red',
  Green: 'green',
  Blue: 'blue',
} as const;

export type CircleColor = (typeof Circle)[keyof typeof Circle];

export class DragDropPage extends BasePage {
  protected readonly path = '/drag-and-drop-circles';
  protected readonly loadedLocator: Locator;

  private readonly sourceZone: Locator;
  private readonly targetZone: Locator;

  constructor(page: Page) {
    super(page);
    this.sourceZone = page.locator('#source');
    this.targetZone = page.locator('#target');
    this.loadedLocator = page.getByRole('heading', { name: 'Drag and Drop Circles' });
  }

  async dragCircleToTarget(color: CircleColor): Promise<void> {
    await this.emitDrag(`.dragItems .${color}`, '#target');
  }

  async dragCircleToSource(color: CircleColor): Promise<void> {
    await this.emitDrag(`#target .${color}`, '#source');
  }

  private async emitDrag(fromSelector: string, toSelector: string): Promise<void> {
    await this.page.evaluate(
      ({ from, to }) => {
        const sourceEl = document.querySelector(from);
        const targetEl = document.querySelector(to);
        if (!sourceEl || !targetEl) return;
        const dataTransfer = new DataTransfer();
        dataTransfer.setData('text', sourceEl.className);
        sourceEl.dispatchEvent(new DragEvent('dragstart', { dataTransfer, bubbles: true }));
        targetEl.dispatchEvent(new DragEvent('dragover', { dataTransfer, bubbles: true }));
        targetEl.dispatchEvent(new DragEvent('drop', { dataTransfer, bubbles: true }));
        sourceEl.dispatchEvent(new DragEvent('dragend', { dataTransfer, bubbles: true }));
      },
      { from: fromSelector, to: toSelector },
    );
  }

  async expectCircleInTarget(color: CircleColor): Promise<void> {
    await expect(this.targetZone.locator(`.${color}`)).toBeVisible();
  }

  async expectCircleInSource(color: CircleColor): Promise<void> {
    await expect(this.sourceZone.locator(`.${color}`)).toBeVisible();
  }

  async expectSourceCount(n: number): Promise<void> {
    await expect(this.sourceZone.locator('> div')).toHaveCount(n);
  }

  async expectTargetCount(n: number): Promise<void> {
    await expect(this.targetZone.locator('> div')).toHaveCount(n);
  }
}
