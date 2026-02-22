import { faker } from '@faker-js/faker';
import type { NoteCategory, RegisterPayload, CreateNotePayload } from '../types/index.js';
import { PaymentMethod, type FormData } from '../pages/form-validation.page.js';

const CATEGORIES: NoteCategory[] = ['Home', 'Work', 'Personal'];

export function generateUser(overrides?: Partial<RegisterPayload>): RegisterPayload {
  return {
    name: faker.person.fullName(),
    email: `test_${faker.string.uuid()}@example.com`,
    password: faker.internet.password({ length: 12 }),
    ...overrides,
  };
}

export function generateNote(category?: NoteCategory): CreateNotePayload {
  return {
    title: faker.lorem.sentence({ min: 2, max: 5 }),
    description: faker.lorem.paragraph(),
    category: category ?? faker.helpers.arrayElement(CATEGORIES),
  };
}

const PAYMENT_METHODS = Object.values(PaymentMethod);

export function generatePhone(): string {
  const prefix = faker.string.numeric(3);
  const number = faker.string.numeric(7);
  return `${prefix}-${number}`;
}

function generateFutureDate(): string {
  return faker.date.future({ years: 1 }).toISOString().split('T')[0];
}

export function generateFormData(overrides?: Partial<FormData>): Required<FormData> {
  return {
    contactName: faker.person.fullName(),
    contactNumber: generatePhone(),
    pickupDate: generateFutureDate(),
    paymentMethod: faker.helpers.arrayElement(PAYMENT_METHODS),
    ...overrides,
  };
}
