/** The colours a section stands on, by their class in `landing.css`. */
export const GROUNDS = ['noon', 'dusk', 'night', 'on-rani', 'on-deep', 'on-paper'] as const;
export type Ground = (typeof GROUNDS)[number];

const FIRST: Readonly<Record<string, Ground>> = { '/': 'noon', '/everything': 'on-deep', '/soon': 'dusk', '/help': 'on-rani' };

/** What a page begins with. */
export const firstGroundOf = (path: string): Ground => FIRST[path] ?? 'night';
