import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { INK } from '@/common/constants/ink';

it('has the same inks as the styles', () => {
  const styles = readFileSync('src/common/styles/inks.css', 'utf8');
  const inksOfStyles = [...styles.matchAll(/--ink-([\w-]+): (#\w{6});/g)].map(([, name, ink]) => [
    name!.replaceAll('-', '_').toUpperCase(),
    ink,
  ]);
  expect(Object.fromEntries(inksOfStyles)).toEqual(INK);
});
