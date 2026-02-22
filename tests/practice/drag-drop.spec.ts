import { test } from '@fixtures/practice.fixture.js';
import { Circle } from '@pages/drag-drop.page.js';
import { suite } from 'allure-js-commons';

test.describe('Drag and Drop кругов', () => {
  test.beforeEach(async ({ dragDropPage }) => {
    suite('Drag and Drop');
    await dragDropPage.open();
  });

  test('3.1  - перетаскивание одного круга в цель', { tag: ['@smoke', '@critical'] }, async ({ dragDropPage }) => {
    await test.step('Проверить начальное состояние: 3 круга в источнике', async () => {
      await dragDropPage.expectSourceCount(3);
      await dragDropPage.expectTargetCount(0);
    });

    await test.step('Перетащить красный круг в цель', async () => {
      await dragDropPage.dragCircleToTarget(Circle.Red);
    });

    await test.step('Проверить, что красный круг переместился', async () => {
      await dragDropPage.expectCircleInTarget(Circle.Red);
      await dragDropPage.expectSourceCount(2);
      await dragDropPage.expectTargetCount(1);
    });
  });

  test('3.2  - перетаскивание всех трёх кругов в цель', { tag: ['@critical'] }, async ({ dragDropPage }) => {
    await test.step('Перетащить все круги по одному', async () => {
      await dragDropPage.dragCircleToTarget(Circle.Red);
      await dragDropPage.expectCircleInTarget(Circle.Red);

      await dragDropPage.dragCircleToTarget(Circle.Green);
      await dragDropPage.expectCircleInTarget(Circle.Green);

      await dragDropPage.dragCircleToTarget(Circle.Blue);
      await dragDropPage.expectCircleInTarget(Circle.Blue);
    });

    await test.step('Проверить: источник пуст, в цели все 3', async () => {
      await dragDropPage.expectSourceCount(0);
      await dragDropPage.expectTargetCount(3);
    });
  });

  test('3.3  - каждый круг перетаскивается отдельно', { tag: ['@critical'] }, async ({ dragDropPage }) => {
    for (const color of Object.values(Circle)) {
      await test.step(`Перетащить ${color} круг в цель (с чистого состояния)`, async () => {
        await dragDropPage.open();
        await dragDropPage.dragCircleToTarget(color);
        await dragDropPage.expectCircleInTarget(color);
      });
    }
  });

  test('3.4  - счётчик источника уменьшается после каждого перетаскивания', { tag: ['@critical'] }, async ({ dragDropPage }) => {
    await test.step('Проверить начальный счётчик: 3', async () => {
      await dragDropPage.expectSourceCount(3);
    });

    await test.step('Перетащить green  - осталось 2', async () => {
      await dragDropPage.dragCircleToTarget(Circle.Green);
      await dragDropPage.expectSourceCount(2);
    });

    await test.step('Перетащить blue  - осталось 1', async () => {
      await dragDropPage.dragCircleToTarget(Circle.Blue);
      await dragDropPage.expectSourceCount(1);
    });
  });

  test('3.5  - перетаскивание круга обратно в источник (негативный тест)', { tag: ['@critical'] }, async ({ dragDropPage }) => {
    await test.step('Перетащить красный круг в цель', async () => {
      await dragDropPage.dragCircleToTarget(Circle.Red);
      await dragDropPage.expectCircleInTarget(Circle.Red);
      await dragDropPage.expectTargetCount(1);
    });

    await test.step('Попытаться вернуть красный круг в источник', async () => {
      await dragDropPage.dragCircleToSource(Circle.Red);
    });

    await test.step('Проверить, что круг остался в цели (нет drop-обработчика)', async () => {
      await dragDropPage.expectCircleInTarget(Circle.Red);
      await dragDropPage.expectTargetCount(1);
      await dragDropPage.expectSourceCount(2);
    });
  });

  test('3.6  - оставшиеся круги не затронуты после перетаскивания', { tag: ['@critical'] }, async ({ dragDropPage }) => {
    await test.step('Перетащить только green круг в цель', async () => {
      await dragDropPage.dragCircleToTarget(Circle.Green);
    });

    await test.step('Проверить, что red и blue остались в источнике', async () => {
      await dragDropPage.expectCircleInSource(Circle.Red);
      await dragDropPage.expectCircleInSource(Circle.Blue);
      await dragDropPage.expectCircleInTarget(Circle.Green);
    });
  });

  test('3.7  - обновление страницы сбрасывает состояние', { tag: ['@critical'] }, async ({ dragDropPage }) => {
    await test.step('Перетащить два круга в цель', async () => {
      await dragDropPage.dragCircleToTarget(Circle.Red);
      await dragDropPage.dragCircleToTarget(Circle.Blue);
      await dragDropPage.expectSourceCount(1);
      await dragDropPage.expectTargetCount(2);
    });

    await test.step('Обновить страницу и проверить начальное состояние', async () => {
      await dragDropPage.open();
      await dragDropPage.expectSourceCount(3);
      await dragDropPage.expectTargetCount(0);
    });
  });
});
