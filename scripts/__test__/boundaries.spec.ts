import { expect, it } from 'vitest';
import { findViolations } from '../boundaries.ts';

const BUYERS_PAGE = 'src/modules/buyers/pages/buyers-page.tsx';

it.each([
  [
    'a module that imports another one',
    BUYERS_PAGE,
    "import { Till } from '@/modules/everything/till';",
  ],
  [
    'common code that knows a module',
    'src/common/helpers/a.ts',
    "import { x } from '@/modules/buyers/x';",
  ],
  ['a relative import', BUYERS_PAGE, "import { x } from '../x';"],
  ['a type beside the code', BUYERS_PAGE, 'interface Props {\n  name: string;\n}'],
  ['a compared word', BUYERS_PAGE, "if (stage === 'held') {}"],
  ['a word in a switch', BUYERS_PAGE, "case 'held':"],
  ['a test beside the code', 'src/modules/buyers/helpers/sale.spec.ts', ''],
])('refuses %s', (_, file, source) => {
  expect(findViolations({ [file]: source })).toHaveLength(1);
});

it.each([
  ['a module that imports common code', BUYERS_PAGE, "import { x } from '@/common/helpers/x';"],
  ['a route that imports a module', 'src/app/page.tsx', "import { x } from '@/modules/buyers/x';"],
  ['a type in its folder', 'src/modules/buyers/types/helpers.ts', 'export interface Sale {}'],
  ['a type read off a value', BUYERS_PAGE, 'type Stage = typeof STAGE;'],
  ['a word of the browser', BUYERS_PAGE, "if (event.type === 'click') {}"],
  ['a test that writes words', 'src/common/helpers/__test__/a.spec.ts', "if (x === 'held') {}"],
])('allows %s', (_, file, source) => {
  expect(findViolations({ [file]: source })).toEqual([]);
});
