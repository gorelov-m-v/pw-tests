import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page.js';
import { APP_PATH } from '../config/paths.js';
import type { NoteCategory } from '../types/index.js';

export class NotesPage extends BasePage {
  protected readonly path = APP_PATH;
  protected readonly loadedLocator: Locator;

  private readonly addNoteButton: Locator;
  private readonly noteCards: Locator;
  private readonly noteTitleInput: Locator;
  private readonly noteDescriptionInput: Locator;
  private readonly noteCategorySelect: Locator;
  private readonly noteSubmitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.addNoteButton = page.getByRole('button', { name: /add note/i });
    this.loadedLocator = this.addNoteButton;
    this.noteCards = page.getByTestId('note-card');
    this.noteTitleInput = page.getByTestId('note-title');
    this.noteDescriptionInput = page.getByTestId('note-description');
    this.noteCategorySelect = page.getByTestId('note-category');
    this.noteSubmitButton = page.getByTestId('note-submit');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.addNoteButton).toBeVisible();
  }

  async createNote(title: string, description: string, category: NoteCategory): Promise<void> {
    await this.addNoteButton.click();
    await this.noteCategorySelect.selectOption(category);
    await this.noteTitleInput.fill(title);
    await this.noteDescriptionInput.fill(description);
    await this.noteSubmitButton.click();
    await this.page
      .getByTestId('note-card-title')
      .filter({ hasText: title })
      .first()
      .waitFor();
  }

  async editNote(currentTitle: string, updates: { title?: string; description?: string; category?: NoteCategory }): Promise<void> {
    const card = this.noteCards.filter({ hasText: currentTitle }).first();
    await card.getByTestId('note-edit').click();

    if (updates.title !== undefined) await this.noteTitleInput.fill(updates.title);
    if (updates.description !== undefined) await this.noteDescriptionInput.fill(updates.description);
    if (updates.category !== undefined) await this.noteCategorySelect.selectOption(updates.category);

    await this.noteSubmitButton.click();

    const expectedTitle = updates.title ?? currentTitle;
    await this.page
      .getByTestId('note-card-title')
      .filter({ hasText: expectedTitle })
      .first()
      .waitFor();
  }

  async expectNoteVisible(title: string): Promise<void> {
    await expect(
      this.page.getByTestId('note-card-title').filter({ hasText: title }).first(),
    ).toBeVisible();
  }

  async expectNoteNotVisible(title: string): Promise<void> {
    await expect(
      this.page.getByTestId('note-card-title').filter({ hasText: title }),
    ).toHaveCount(0);
  }

  async expectNoteCompleted(title: string, completed: boolean): Promise<void> {
    const card = this.noteCards.filter({ hasText: title }).first();
    const toggle = card.getByTestId('toggle-note-switch');
    if (completed) {
      await expect(toggle).toBeChecked();
    } else {
      await expect(toggle).not.toBeChecked();
    }
  }

  async deleteNote(title: string): Promise<void> {
    const card = this.noteCards.filter({ hasText: title }).first();
    await card.getByRole('button', { name: 'Delete' }).click();
    await this.page.getByTestId('note-delete-confirm').click();
    await card.waitFor({ state: 'hidden' });
  }

  async toggleNoteComplete(title: string): Promise<void> {
    const card = this.noteCards.filter({ hasText: title }).first();
    await card.getByTestId('toggle-note-switch').click();
  }
}
