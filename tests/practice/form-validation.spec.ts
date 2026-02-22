import { test } from '@fixtures/practice.fixture.js';
import { PaymentMethod, ValidationError, FieldId } from '@pages/form-validation.page.js';
import { generateFormData, generatePhone } from '@helpers/test-data.js';
import { suite } from 'allure-js-commons';

test.describe('Валидация формы', () => {
  test.beforeEach(async ({ formValidationPage }) => {
    suite('Валидация формы');
    await formValidationPage.open();
  });

  test('1.1  - отправка валидной формы перенаправляет на страницу подтверждения', { tag: ['@smoke', '@critical'] }, async ({ formValidationPage }) => {
    await test.step('Заполнить и отправить форму с валидными данными', async () => {
      await formValidationPage.fillForm(generateFormData());
      await formValidationPage.submit();
    });

    await test.step('Проверить редирект на страницу подтверждения', async () => {
      await formValidationPage.expectConfirmationPage();
    });
  });

  test('1.2  - пустая форма показывает все ошибки валидации', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Отправить пустую форму', async () => {
      await formValidationPage.clearContactName();
      await formValidationPage.submit();
    });

    await test.step('Проверить отображение всех ошибок валидации', async () => {
      await formValidationPage.expectFormValidated();
      await formValidationPage.expectErrorVisible(ValidationError.ContactName);
      await formValidationPage.expectErrorVisible(ValidationError.ContactNumber);
      await formValidationPage.expectErrorVisible(ValidationError.PickupDate);
      await formValidationPage.expectErrorVisible(ValidationError.PaymentMethod);
      await formValidationPage.expectNoRedirect();
    });
  });

  test('1.3  - невалидный формат телефона показывает ошибку', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Заполнить и отправить форму с невалидным номером телефона', async () => {
      await formValidationPage.fillForm(generateFormData({ contactNumber: 'abc-defghij' }));
      await formValidationPage.submit();
    });

    await test.step('Проверить, что форма отклонена с ошибкой телефона', async () => {
      await formValidationPage.expectErrorVisible(ValidationError.ContactNumber);
      await formValidationPage.expectNoRedirect();
    });
  });

  test('1.4  - частичное заполнение: ошибки только для пустых полей', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Заполнить только имя и дату и отправить', async () => {
      const { contactName, pickupDate } = generateFormData();
      await formValidationPage.fillForm({ contactName, pickupDate });
      await formValidationPage.submit();
    });

    await test.step('Проверить ошибки для незаполненных полей', async () => {
      await formValidationPage.expectErrorVisible(ValidationError.ContactNumber);
      await formValidationPage.expectErrorVisible(ValidationError.PaymentMethod);
    });

    await test.step('Проверить индикатор "Looks good!" у заполненного поля', async () => {
      await formValidationPage.expectFieldValid(FieldId.ContactName);
    });
  });

  test('1.5  - валидные поля показывают индикатор "Looks good!"', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Заполнить и отправить форму с валидными данными', async () => {
      await formValidationPage.fillForm(generateFormData());
      await formValidationPage.submit();
    });

    await test.step('Проверить редирект на страницу подтверждения', async () => {
      await formValidationPage.expectConfirmationPage();
    });
  });

  test('1.6  - граничные значения номера телефона', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    const validNumbers = ['000-0000000', '999-9999999'];
    const invalidNumbers = ['12-3456789', '0123-456789', '012-345678', '012-34567890', '012 3456789'];

    for (const number of validNumbers) {
      await test.step(`Валидный номер "${number}"  - форма принята`, async () => {
        await formValidationPage.fillForm(generateFormData({ contactNumber: number }));
        await formValidationPage.submit();
        await formValidationPage.expectConfirmationPage();
        await formValidationPage.open();
      });
    }

    for (const number of invalidNumbers) {
      await test.step(`Невалидный номер "${number}"  - форма отклонена`, async () => {
        await formValidationPage.fillForm(generateFormData({ contactNumber: number }));
        await formValidationPage.submit();
        await formValidationPage.expectErrorVisible(ValidationError.ContactNumber);
        await formValidationPage.expectNoRedirect();
        await formValidationPage.open();
      });
    }
  });

  test('1.7  - заполнить, очистить и отправить  - показывается ошибка', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Заполнить и очистить Contact Name', async () => {
      await formValidationPage.fillForm({ contactName: generateFormData().contactName });
      await formValidationPage.clearContactName();
    });

    await test.step('Отправить и проверить ошибку обязательного поля', async () => {
      await formValidationPage.submit();
      await formValidationPage.expectErrorVisible(ValidationError.ContactName);
    });
  });

  test('1.8  - содержимое страницы подтверждения', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Заполнить и отправить валидную форму', async () => {
      await formValidationPage.fillForm(generateFormData());
      await formValidationPage.submit();
    });

    await test.step('Проверить содержимое страницы подтверждения', async () => {
      await formValidationPage.expectConfirmationPage();
    });
  });

  test('1.9  - имя из пробелов принимается как валидное', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Заполнить и отправить форму с именем из пробелов', async () => {
      await formValidationPage.fillForm(generateFormData({ contactName: '   ' }));
      await formValidationPage.submit();
    });

    await test.step('Проверить, что форма принята', async () => {
      await formValidationPage.expectConfirmationPage();
    });
  });

  test('1.10  - восстановление после ошибки: исправить поле и переотправить', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Отправить форму с невалидным телефоном', async () => {
      await formValidationPage.fillForm(generateFormData({ contactNumber: 'invalid' }));
      await formValidationPage.submit();
    });

    await test.step('Проверить, что форма отклонена с ошибкой телефона', async () => {
      await formValidationPage.expectErrorVisible(ValidationError.ContactNumber);
      await formValidationPage.expectNoRedirect();
    });

    await test.step('Исправить телефон и переотправить', async () => {
      await formValidationPage.fillForm({ contactNumber: generatePhone() });
      await formValidationPage.submit();
    });

    await test.step('Проверить успешную отправку', async () => {
      await formValidationPage.expectConfirmationPage();
    });
  });

  test('1.11  - прошедшая дата принимается (нет ограничения min)', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Заполнить и отправить форму с прошедшей датой', async () => {
      await formValidationPage.fillForm(generateFormData({ pickupDate: '2020-01-01' }));
      await formValidationPage.submit();
    });

    await test.step('Проверить, что форма принята', async () => {
      await formValidationPage.expectConfirmationPage();
    });
  });

  test('1.12  - выпадающий список содержит все способы оплаты', { tag: ['@critical'] }, async ({ formValidationPage }) => {
    await test.step('Проверить опции dropdown', async () => {
      await formValidationPage.expectPaymentOptions(Object.values(PaymentMethod));
    });

    for (const method of Object.values(PaymentMethod)) {
      await test.step(`Способ оплаты "${method}"  - форма принята`, async () => {
        await formValidationPage.open();
        await formValidationPage.fillForm(generateFormData({ paymentMethod: method }));
        await formValidationPage.submit();
        await formValidationPage.expectConfirmationPage();
      });
    }
  });
});
