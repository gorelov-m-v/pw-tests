import { testWithSharedAuth as test, expect } from '@fixtures/shared-auth.fixture.js';
import { generateNote } from '@helpers/test-data.js';
import { expectSuccess } from '@helpers/api-assert.js';
import { suite } from 'allure-js-commons';

test.describe('Заметки  - UI + API', () => {
  test.describe.configure({ mode: 'serial' });

  test.beforeEach(() => {
    suite('Заметки');
  });

  test(
    'заметки, созданные через API, отображаются в UI',
    { tag: ['@smoke', '@critical'] },
    async ({ notesApi, notesPage }) => {
      const note1 = generateNote('Home');
      const note2 = generateNote('Work');

      await test.step('Создать заметки через API', async () => {
        await notesApi.create(note1);
        await notesApi.create(note2);
      });

      await test.step('Проверить отображение заметок в UI', async () => {
        await notesPage.open();
        await notesPage.expectLoaded();
        await notesPage.expectNoteVisible(note1.title);
        await notesPage.expectNoteVisible(note2.title);
      });
    },
  );

  test(
    'заметка, удалённая через API, исчезает из UI',
    { tag: ['@critical'] },
    async ({ notesApi, notesPage }) => {
      const note = generateNote('Personal');

      const noteId = await test.step('Создать заметку через API', async () => {
        const created = await notesApi.create(note);
        expectSuccess(created);
        return created.data.id;
      });

      await test.step('Проверить отображение заметки в UI', async () => {
        await notesPage.open();
        await notesPage.expectLoaded();
        await notesPage.expectNoteVisible(note.title);
      });

      await test.step('Удалить заметку через API и проверить исчезновение из UI', async () => {
        await notesApi.remove(noteId);
        await notesPage.reload();
        await notesPage.expectNoteNotVisible(note.title);
      });
    },
  );

  test(
    'заметка, созданная в UI, доступна через API',
    { tag: ['@smoke', '@critical'] },
    async ({ notesApi, notesPage }) => {
      const note = generateNote('Home');

      await test.step('Создать заметку через UI', async () => {
        await notesPage.open();
        await notesPage.expectLoaded();
        await notesPage.createNote(note.title, note.description, note.category);
        await notesPage.expectNoteVisible(note.title);
      });

      await test.step('Проверить наличие заметки в API', async () => {
        const allNotes = await notesApi.getAll();
        expectSuccess(allNotes);

        const found = allNotes.data.find((n) => n.title === note.title);
        expect(found, `Note "${note.title}" not found in API response`).toBeDefined();
        expect.soft(found!.description).toBe(note.description);
        expect.soft(found!.category).toBe(note.category);
        expect.soft(found!.completed).toBe(false);
      });
    },
  );

  test(
    'переключение статуса заметки в UI отражается в API',
    { tag: ['@critical'] },
    async ({ notesApi, notesPage }) => {
      const note = generateNote('Work');

      const noteId = await test.step('Создать заметку через API', async () => {
        const created = await notesApi.create(note);
        expectSuccess(created);
        expect(created.data.completed).toBe(false);
        return created.data.id;
      });

      await test.step('Переключить статус выполнения в UI', async () => {
        await notesPage.open();
        await notesPage.expectLoaded();
        await notesPage.toggleNoteComplete(note.title);
      });

      await test.step('Проверить отражение статуса в API', async () => {
        await expect
          .poll(
            async () => {
              const updated = await notesApi.getById(noteId);
              return updated.success ? updated.data.completed : false;
            },
            { timeout: 10_000 },
          )
          .toBe(true);
      });
    },
  );

  test(
    'заметка, удалённая в UI, удаляется из API',
    { tag: ['@critical'] },
    async ({ notesApi, notesPage }) => {
      const note = generateNote('Personal');

      const noteId = await test.step('Создать заметку через API', async () => {
        const created = await notesApi.create(note);
        expectSuccess(created);
        return created.data.id;
      });

      await test.step('Удалить заметку через UI', async () => {
        await notesPage.open();
        await notesPage.expectLoaded();
        await notesPage.expectNoteVisible(note.title);
        await notesPage.deleteNote(note.title);
        await notesPage.expectNoteNotVisible(note.title);
      });

      await test.step('Проверить удаление заметки из API', async () => {
        const getRes = await notesApi.getById(noteId);
        expect(getRes.success).toBe(false);
      });
    },
  );

  test(
    'полный жизненный цикл заметки: создание → редактирование → статус → удаление',
    { tag: ['@smoke', '@critical'] },
    async ({ notesApi, notesPage }) => {
      const note = generateNote('Home');
      const updatedNote = generateNote('Work');

      const noteId = await test.step('Создать заметку через API', async () => {
        const created = await notesApi.create(note);
        expectSuccess(created);
        expect(created.data.title).toBe(note.title);
        expect(created.data.category).toBe(note.category);
        expect(created.data.completed).toBe(false);
        return created.data.id;
      });

      await test.step('Проверить заметку через API (GET by ID)', async () => {
        const fetched = await notesApi.getById(noteId);
        expectSuccess(fetched);
        expect(fetched.data.title).toBe(note.title);
        expect(fetched.data.description).toBe(note.description);
        expect(fetched.data.category).toBe(note.category);
      });

      await test.step('Обновить заметку через API (PUT)', async () => {
        const updated = await notesApi.update(noteId, {
          title: updatedNote.title,
          description: updatedNote.description,
          category: updatedNote.category,
          completed: false,
        });
        expectSuccess(updated);
        expect(updated.data.title).toBe(updatedNote.title);
        expect(updated.data.description).toBe(updatedNote.description);
        expect(updated.data.category).toBe(updatedNote.category);
      });

      await test.step('Проверить изменения через API', async () => {
        const fetched = await notesApi.getById(noteId);
        expectSuccess(fetched);
        expect(fetched.data.title).toBe(updatedNote.title);
        expect(fetched.data.description).toBe(updatedNote.description);
        expect(fetched.data.category).toBe(updatedNote.category);
        expect(fetched.data.completed).toBe(false);
      });

      await test.step('Переключить статус заметки через API (PATCH)', async () => {
        const patched = await notesApi.updateStatus(noteId, true);
        expectSuccess(patched);
        expect(patched.data.completed).toBe(true);
      });

      await test.step('Проверить статус через API', async () => {
        const fetched = await notesApi.getById(noteId);
        expectSuccess(fetched);
        expect(fetched.data.completed).toBe(true);
      });

      await test.step('Удалить заметку через UI', async () => {
        await notesPage.open();
        await notesPage.expectLoaded();
        await notesPage.expectNoteVisible(updatedNote.title);
        await notesPage.expectNoteCompleted(updatedNote.title, true);
        await notesPage.deleteNote(updatedNote.title);
        await notesPage.expectNoteNotVisible(updatedNote.title);
      });
    },
  );

  test(
    'полный жизненный цикл заметки (только UI): создание → редактирование → статус → удаление',
    { tag: ['@critical'] },
    async ({ notesPage }) => {
      const note = generateNote('Home');
      const updatedNote = generateNote('Work');

      await test.step('Открыть дашборд', async () => {
        await notesPage.open();
        await notesPage.expectLoaded();
      });

      await test.step('Создать заметку через UI', async () => {
        await notesPage.createNote(note.title, note.description, note.category);
        await notesPage.expectNoteVisible(note.title);
        await notesPage.expectNoteCompleted(note.title, false);
      });

      await test.step('Отредактировать заметку через UI (title, description, category)', async () => {
        await notesPage.editNote(note.title, {
          title: updatedNote.title,
          description: updatedNote.description,
          category: updatedNote.category,
        });
        await notesPage.expectNoteVisible(updatedNote.title);
      });

      await test.step('Переключить статус выполнения через UI', async () => {
        await notesPage.toggleNoteComplete(updatedNote.title);
        await notesPage.expectNoteCompleted(updatedNote.title, true);
      });

      await test.step('Удалить заметку через UI', async () => {
        await notesPage.deleteNote(updatedNote.title);
        await notesPage.expectNoteNotVisible(updatedNote.title);
      });
    },
  );
});
