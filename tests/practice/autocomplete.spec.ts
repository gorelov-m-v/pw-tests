import { test, expect } from '@fixtures/practice.fixture.js';
import { Country } from '@pages/autocomplete.page.js';
import { suite } from 'allure-js-commons';

test.describe('Автодополнение стран', () => {
  test.beforeEach(async ({ autocompletePage }) => {
    suite('Автодополнение стран');
    await autocompletePage.open();
  });

  test('2.1  - ввод, выбор из списка и отправка', { tag: ['@smoke', '@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Uni" и проверить список подсказок', async () => {
      await autocompletePage.typeCountry('Uni');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectSuggestionPresent(Country.UnitedKingdom);
      await autocompletePage.expectSuggestionPresent(Country.UnitedStatesOfAmerica);
      await autocompletePage.expectSuggestionPresent(Country.UnitedArabEmirates);
    });

    await test.step('Выбрать "United Kingdom" и проверить заполнение поля', async () => {
      await autocompletePage.selectSuggestion(Country.UnitedKingdom);
      const value = await autocompletePage.getInputValue();
      expect(value).toBe(Country.UnitedKingdom);
      await autocompletePage.expectNoSuggestions();
    });

    await test.step('Отправить форму и проверить результат', async () => {
      await autocompletePage.submit();
      await autocompletePage.expectResult(Country.UnitedKingdom);
      await autocompletePage.expectInputEmpty();
    });
  });

  test('2.2  - выбор единственного результата', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Zimb" и выбрать единственную подсказку', async () => {
      await autocompletePage.typeCountry('Zimb');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectSuggestionPresent(Country.Zimbabwe);
      await autocompletePage.selectSuggestion(Country.Zimbabwe);
    });

    await test.step('Отправить и проверить результат', async () => {
      await autocompletePage.submit();
      await autocompletePage.expectResult(Country.Zimbabwe);
    });
  });

  test('2.3  - нет совпадений для несуществующей страны', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Zzzzz" и проверить отсутствие подсказок', async () => {
      await autocompletePage.typeCountry('Zzzzz');
      await autocompletePage.expectNoSuggestions();
    });
  });

  test('2.4  - совпадающий текст подсвечивается', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Ger" и проверить подсветку в подсказках', async () => {
      await autocompletePage.typeCountry('Ger');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectHighlighted('Ger');
    });
  });

  test('2.5  - очистка поля скрывает подсказки', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Aus"  - подсказки появляются', async () => {
      await autocompletePage.typeCountry('Aus');
      await autocompletePage.expectSuggestionsVisible();
    });

    await test.step('Очистить поле  - подсказки исчезают', async () => {
      await autocompletePage.clearInput();
      await autocompletePage.expectNoSuggestions();
    });
  });

  test('2.6  - изменение запроса обновляет подсказки', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Aus" и проверить наличие Australia', async () => {
      await autocompletePage.typeCountry('Aus');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectSuggestionPresent(Country.Australia);
    });

    await test.step('Очистить и ввести "Bra"  - появляется Brazil', async () => {
      await autocompletePage.clearInput();
      await autocompletePage.typeCountry('Bra');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectSuggestionPresent(Country.Brazil);
    });
  });

  test('2.7  - отправка без выбора из dropdown', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Uni" без выбора подсказки и отправить', async () => {
      await autocompletePage.typeCountry('Uni');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.submit();
    });

    await test.step('Проверить, что результат пуст', async () => {
      await autocompletePage.expectResultEmpty();
    });
  });

  test('2.8  - поиск нечувствителен к регистру', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "uni" строчными буквами и проверить подсказки', async () => {
      await autocompletePage.typeCountry('uni');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectSuggestionPresent(Country.UnitedKingdom);
      await autocompletePage.expectSuggestionPresent(Country.UnitedStatesOfAmerica);
    });
  });

  test('2.9  - один символ вызывает подсказки', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "A" и проверить появление подсказок', async () => {
      await autocompletePage.typeCountry('A');
      await autocompletePage.expectSuggestionsVisible();
    });
  });

  test('2.10  - Escape не закрывает подсказки (нет обработчика)', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Uni" и показать подсказки', async () => {
      await autocompletePage.typeCountry('Uni');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectSuggestionCount(3);
    });

    await test.step('Нажать Escape  - dropdown остаётся открытым', async () => {
      await autocompletePage.pressKey('Escape');
      await autocompletePage.expectSuggestionsVisible();
    });
  });

  test('2.11  - клик вне dropdown закрывает подсказки', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Aus" и показать подсказки', async () => {
      await autocompletePage.typeCountry('Aus');
      await autocompletePage.expectSuggestionsVisible();
    });

    await test.step('Кликнуть вне dropdown  - подсказки исчезают', async () => {
      await autocompletePage.clickOutside();
      await autocompletePage.expectNoSuggestions();
    });
  });

  test('2.12  - ArrowUp переходит к последней подсказке', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Uni" и нажать ArrowUp без предварительного ArrowDown', async () => {
      await autocompletePage.typeCountry('Uni');
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectSuggestionCount(3);
      await autocompletePage.pressKey('ArrowUp');
      await autocompletePage.pressKey('Enter');
    });

    await test.step('Проверить, что выбрана последняя подсказка', async () => {
      const value = await autocompletePage.getInputValue();
      expect(value).toBe(Country.UnitedStatesOfAmerica);
    });
  });

  test('2.13  - точное совпадение: полное имя страны', { tag: ['@critical'] }, async ({ autocompletePage }) => {
    await test.step('Ввести "Germany" и выбрать единственную подсказку', async () => {
      await autocompletePage.typeCountry(Country.Germany);
      await autocompletePage.expectSuggestionsVisible();
      await autocompletePage.expectSuggestionCount(1);
      await autocompletePage.selectSuggestion(Country.Germany);
    });

    await test.step('Отправить и проверить результат', async () => {
      await autocompletePage.submit();
      await autocompletePage.expectResult(Country.Germany);
    });
  });
});
