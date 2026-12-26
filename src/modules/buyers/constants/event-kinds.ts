/** As the app's Explore calls them. */
export const EVENT_KIND_NAMES = {
  music: 'Music',
  nightlife: 'Nightlife',
  comedy: 'Comedy',
  theatre: 'Theatre',
  dance: 'Dance',
  sports: 'Sports',
  outdoors: 'Outdoors',
  festival: 'Festivals',
  workshop: 'Workshops',
  food: 'Food',
  talk: 'Talks',
  exhibition: 'Exhibitions',
};
export type EventKind = keyof typeof EVENT_KIND_NAMES;

/** In units of the drawing: with its font size, each word is a little narrower than this, and the rest goes between its letters. */
export const STAGE_WORD_WIDTH = 1_000;
export const STAGE_WORDS: readonly { kind: EventKind; fontSize: number }[] = [
  { kind: 'comedy', fontSize: 307 },
  { kind: 'theatre', fontSize: 283 },
  { kind: 'music', fontSize: 407 },
  { kind: 'festival', fontSize: 245 },
  { kind: 'outdoors', fontSize: 231 },
];
