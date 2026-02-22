import { test } from '@fixtures/practice.fixture.js';
import { suite } from 'allure-js-commons';

const FileSize = {
  OVER_LIMIT: 600_000,
  AT_LIMIT: 512_000,
  UNDER_LIMIT: 511_487,
} as const;

test.describe('Загрузка файлов', () => {
  test.beforeEach(async ({ uploadPage }) => {
    suite('Загрузка файлов');
    await uploadPage.open();
  });

  test('4.1  - загрузка валидного небольшого файла', { tag: ['@smoke', '@critical'] }, async ({ uploadPage }) => {
    await test.step('Выбрать и загрузить текстовый файл', async () => {
      await uploadPage.setFile({
        name: 'test.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('Hello World'),
      });
      await uploadPage.submit();
    });

    await test.step('Проверить успешную загрузку', async () => {
      await uploadPage.expectSuccess();
    });
  });

  test('4.2  - отклонение файла больше 500KB', { tag: ['@critical'] }, async ({ uploadPage }) => {
    await test.step('Выбрать и загрузить файл > 500KB', async () => {
      await uploadPage.setFile({
        name: 'large-file.txt',
        mimeType: 'text/plain',
        buffer: Buffer.alloc(FileSize.OVER_LIMIT, 'x'),
      });
      await uploadPage.submit();
    });

    await test.step('Проверить ошибку превышения размера', async () => {
      await uploadPage.expectError('File too large');
    });
  });

  test('4.3  - граничное значение: файл ровно 500KB отклоняется', { tag: ['@critical'] }, async ({ uploadPage }) => {
    await test.step('Выбрать и загрузить файл 512000 байт (ровно 500KB)', async () => {
      await uploadPage.setFile({
        name: 'boundary.txt',
        mimeType: 'text/plain',
        buffer: Buffer.alloc(FileSize.AT_LIMIT, 'a'),
      });
      await uploadPage.submit();
    });

    await test.step('Проверить отклонение (сервер отклоняет >= 500KB)', async () => {
      await uploadPage.expectError('File too large');
    });
  });

  test('4.4  - отправка без выбора файла', { tag: ['@critical'] }, async ({ uploadPage }) => {
    await test.step('Нажать Upload без выбора файла', async () => {
      await uploadPage.submit();
    });

    await test.step('Проверить, что страница осталась на /upload', async () => {
      await uploadPage.expectNoRedirect();
    });
  });

  test('4.5  - загрузка файлов разных типов', { tag: ['@critical'] }, async ({ uploadPage }) => {
    const files = [
      { name: 'doc.txt', mimeType: 'text/plain', content: 'text content' },
      { name: 'image.png', mimeType: 'image/png', content: 'PNG-fake-data' },
      { name: 'document.pdf', mimeType: 'application/pdf', content: 'PDF-fake-data' },
    ];

    for (const file of files) {
      await test.step(`Загрузить ${file.name}  - файл принят`, async () => {
        await uploadPage.open();
        await uploadPage.setFile({
          name: file.name,
          mimeType: file.mimeType,
          buffer: Buffer.from(file.content),
        });
        await uploadPage.submit();
        await uploadPage.expectSuccess();
      });
    }
  });

  test('4.6  - спецсимволы в имени файла', { tag: ['@critical'] }, async ({ uploadPage }) => {
    const filenames = [
      'test file (1).txt',
      'file-with-dashes.txt',
      'file_with_underscores.txt',
    ];

    for (const filename of filenames) {
      await test.step(`Загрузить "${filename}"  - файл принят`, async () => {
        await uploadPage.open();
        await uploadPage.setFile({
          name: filename,
          mimeType: 'text/plain',
          buffer: Buffer.from('test content'),
        });
        await uploadPage.submit();
        await uploadPage.expectSuccess();
      });
    }
  });

  test('4.7  - замена файла перед загрузкой', { tag: ['@critical'] }, async ({ uploadPage }) => {
    await test.step('Выбрать первый файл', async () => {
      await uploadPage.setFile({
        name: 'first.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('first file'),
      });
    });

    await test.step('Заменить на второй файл', async () => {
      await uploadPage.setFile({
        name: 'second.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('second file'),
      });
    });

    await test.step('Загрузить и проверить успех', async () => {
      await uploadPage.submit();
      await uploadPage.expectSuccess();
    });
  });

  test('4.8  - загрузка пустого файла (0 байт)', { tag: ['@critical'] }, async ({ uploadPage }) => {
    await test.step('Выбрать и загрузить пустой файл', async () => {
      await uploadPage.setFile({
        name: 'empty.txt',
        mimeType: 'text/plain',
        buffer: Buffer.alloc(0),
      });
      await uploadPage.submit();
    });

    await test.step('Проверить успешную загрузку', async () => {
      await uploadPage.expectSuccess();
    });
  });

  test('4.9  - страница успеха показывает имя файла с timestamp-префиксом', { tag: ['@critical'] }, async ({ uploadPage }) => {
    await test.step('Загрузить файл', async () => {
      await uploadPage.setFile({
        name: 'my-report.txt',
        mimeType: 'text/plain',
        buffer: Buffer.from('report content'),
      });
      await uploadPage.submit();
    });

    await test.step('Проверить имя файла с timestamp-префиксом на странице успеха', async () => {
      await uploadPage.expectSuccess();
      await uploadPage.expectUploadedFilename('my-report.txt');
    });
  });

  test('4.10  - файл чуть меньше 500KB принимается', { tag: ['@critical'] }, async ({ uploadPage }) => {
    await test.step('Выбрать и загрузить файл 511487 байт (499KB)', async () => {
      await uploadPage.setFile({
        name: 'just-under.txt',
        mimeType: 'text/plain',
        buffer: Buffer.alloc(FileSize.UNDER_LIMIT, 'x'),
      });
      await uploadPage.submit();
    });

    await test.step('Проверить успешную загрузку', async () => {
      await uploadPage.expectSuccess();
    });
  });
});
