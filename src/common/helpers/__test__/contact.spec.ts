import { expect, it } from 'vitest';
import { emailLink } from '@/common/helpers/contact';

it('begins an email, with spaces and new lines that every mail program understands', () => {
  expect(emailLink('hello@example.com', 'A question')).toBe(
    'mailto:hello@example.com?subject=A%20question',
  );
  expect(emailLink('hello@example.com', 'My show', 'City: \nDate: ')).toBe(
    'mailto:hello@example.com?subject=My%20show&body=City%3A%20%0ADate%3A%20',
  );
});
