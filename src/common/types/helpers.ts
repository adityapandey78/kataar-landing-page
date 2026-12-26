import type { Ink } from '@/common/constants/ink';

export interface PersonLook {
  head: string;
  body: string;
}

export interface GuestLook extends PersonLook {
  head: Ink;
  body: Ink;
}

export interface ExampleShow {
  id: string;
  name: string;
  /** For comparing. `dayLabel` is what people read. */
  day: string;
  dayLabel: string;
  city: string;
  /** What the organizer asks. The buyer sees the full price. */
  rupees: number;
  isForChildren?: true;
}

export interface Answer {
  question: string;
  answer: string;
}

export interface Palette {
  ground: string;
  a: string;
  b: string;
  paper: string;
  dark: string;
}

/** Room for a name, in % of the container's width. `glyph` and `leading` are parts of the font size. */
export interface TypeBox {
  width: number;
  height: number;
  max: number;
  glyph: number;
  leading: number;
}

export interface Option {
  value: string;
  label: string;
  note?: string;
}

export interface ListSpace {
  neededHeight: number;
  windowHeight: number;
  scrollableHeight: number;
}

/** The stretch of scroll that plays something, in the words of ScrollTrigger. */
export interface ScrollStretch {
  trigger: Element;
  start: string | (() => string);
  end: string;
}

/** Plays as a whole once the scroll has come to `at`, a part of its stretch. */
export interface ScrollMoment {
  at: number;
  animation: gsap.core.Animation;
}

export interface Walk {
  from: string | number;
  steps: number;
  at?: number;
  duration?: number;
}

/** What part of a stretch one picture of a comic strip plays in. */
export interface FramePlay {
  stretch: ScrollStretch;
  scrub: number | true;
  from: number;
  to: number;
}
