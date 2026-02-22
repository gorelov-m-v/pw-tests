import { mergeTests } from '@playwright/test';
import { test as uiTest } from './base.fixture.js';
import { test as apiTest } from './api.fixture.js';

export const test = mergeTests(uiTest, apiTest);
export { expect } from '@playwright/test';
