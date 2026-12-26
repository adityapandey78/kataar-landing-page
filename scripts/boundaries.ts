// The rules of the folders, which no linter knows. They are written down in the README.

/** Source by path from the root of the repository, such as `src/app/page.tsx`. */
export type Sources = Record<string, string>;

const IMPORT =
  /(?:^|\n)\s*(?:import|export)\s(?:[^'";]*?\sfrom\s*)?'([^']+)'|\bimport\('([^']+)'\)/g;
/** Up to the first empty line. */
const TYPE = /^(?:export )?(?:interface|type) (\w+)(?:[^\n]*\n(?!\n))*[^\n]*/gm;
/** Constants name their own values, and `app` holds routes. */
const MAY_HOLD_TYPES = /\/(types|constants|app)\/|\.(spec|d)\.tsx?$/;
/** `=== 'paid'`, `'paid' !==` and `case 'paid':`. */
const COMPARED_WORD = /[!=]== '([A-Za-z][\w.-]+)'|'([A-Za-z][\w.-]+)' [!=]== |\bcase '([^']+)':/g;
/** What the browser calls things. They never change, and everybody knows them. */
const PLATFORM_WORDS = new Set(['click']);
/** What may import what, besides itself. */
const MAY_IMPORT: Record<string, string[]> = { common: [], modules: ['common'] };

export const findViolations = (sources: Sources): string[] =>
  Object.entries(sources).flatMap(([file, source]) => {
    const isSpec = file.includes('.spec.');
    const isMisplacedSpec = isSpec && !file.includes('/__test__/');
    return [
      ...(isMisplacedSpec ? [`${file}: tests belong in a __test__ folder`] : []),
      ...findMisplacedTypes(file, source),
      ...(isSpec ? [] : findBareWords(file, source)),
      ...importsOf(source).flatMap((imported) => findImportViolations(file, imported)),
    ];
  });

const importsOf = (source: string): string[] =>
  [...source.matchAll(IMPORT)].flatMap((match) => match[1] ?? match[2] ?? []);

const findImportViolations = (file: string, imported: string): string[] => {
  if (imported.startsWith('.')) {
    return [`${file}: import ${imported} from the source root, with @/`];
  }
  if (!imported.startsWith('@/')) {
    return [];
  }
  const from = placeOf(file.replace(/^src\//, ''));
  const to = placeOf(imported.slice(2));
  if (from.area !== to.area && MAY_IMPORT[from.area]?.includes(to.area) === false) {
    return [`${file}: ${from.area} may not import ${to.area} (${imported})`];
  }
  if (from.module && to.module && from.module !== to.module) {
    return [`${file}: module ${from.module} may not import module ${to.module}`];
  }
  return [];
};

const placeOf = (path: string): { area: string; module: string | null } => {
  const [area = '', name = null] = path.split('/');
  return { area, module: area === 'modules' ? name : null };
};

const findMisplacedTypes = (file: string, source: string): string[] =>
  MAY_HOLD_TYPES.test(file)
    ? []
    : [...source.matchAll(TYPE)]
        .filter(([declaration]) => !/\btypeof\b/.test(declaration))
        .map(([, name]) => `${file}: type ${name} belongs in the types folder of its module`);

const findBareWords = (file: string, source: string): string[] =>
  source
    .split('\n')
    .filter((line) => !/^\s*(\/\/|\*|\/\*)|\btypeof [\w.]+ [!=]==/.test(line))
    .flatMap((line) => [...line.matchAll(COMPARED_WORD)])
    .map(([, right, left, branch]) => right ?? left ?? branch ?? '')
    .filter((word) => !PLATFORM_WORDS.has(word))
    .map((word) => `${file}: '${word}' needs a constant`);
