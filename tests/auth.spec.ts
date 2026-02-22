import { testWithCleanup as test, expect } from '@fixtures/cleanup.fixture.js';
import { generateUser } from '@helpers/test-data.js';
import { expectSuccess } from '@helpers/api-assert.js';
import { suite } from 'allure-js-commons';

test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Аутентификация  - UI + API', () => {
  test.beforeEach(() => {
    suite('Аутентификация');
  });

  test(
    'регистрация через UI и проверка аккаунта через API',
    { tag: ['@smoke', '@critical'] },
    async ({ registerPage, usersApi, loginPage, cleanupUser }) => {
      const user = generateUser();
      cleanupUser(user.email, user.password);

      await test.step('Зарегистрировать пользователя через UI-форму', async () => {
        await registerPage.open();
        await registerPage.register(user.name, user.email, user.password);
        await registerPage.expectRegistrationSuccess();
        await registerPage.navigateToLoginAfterRegistration();
        await loginPage.expectLoginHeading();
      });

      await test.step('Проверить существование аккаунта через API', async () => {
        const loginRes = await usersApi.login({ email: user.email, password: user.password });
        expectSuccess(loginRes);
        expect(loginRes.data.email).toBe(user.email);
      });
    },
  );

  test(
    'регистрация через API и вход через UI',
    { tag: ['@smoke', '@critical'] },
    async ({ usersApi, loginPage, notesPage, cleanupUser }) => {
      const user = generateUser();
      cleanupUser(user.email, user.password);

      await test.step('Создать пользователя через API', async () => {
        const regRes = await usersApi.register(user);
        expectSuccess(regRes);
      });

      await test.step('Войти через UI-форму', async () => {
        await loginPage.open();
        await loginPage.login(user.email, user.password);
        await notesPage.expectLoaded();
      });
    },
  );

  test(
    'удаление аккаунта через API и проверка неудачного входа в UI',
    { tag: ['@critical'] },
    async ({ usersApi, loginPage }) => {
      const user = generateUser();

      await test.step('Создать и удалить аккаунт через API', async () => {
        const regRes = await usersApi.register(user);
        expectSuccess(regRes);

        const loginRes = await usersApi.login({ email: user.email, password: user.password });
        expectSuccess(loginRes);

        await usersApi.deleteAccount();
      });

      await test.step('Попытаться войти с удалёнными учётными данными', async () => {
        await loginPage.open();
        await loginPage.login(user.email, user.password);
        await loginPage.expectErrorMessage('Incorrect email address or password');
      });
    },
  );
});
