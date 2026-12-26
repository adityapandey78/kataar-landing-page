import { gsap } from 'gsap';
import { CURTAIN_PATH } from '@/common/constants/logo';
import { MEDIA } from '@/common/constants/media';
import { fillStretch, followScroll, whenPinned } from '@/common/helpers/scroll-animation';
import type { SceneScreen, StopScene } from '@/common/types/hooks';
import { type EventKind, STAGE_WORDS } from '@/modules/buyers/constants/event-kinds';
import {
  closedCurtainPath,
  CURTAIN_HEIGHT,
  CURTAIN_TOP,
  foldsPath,
  HIDDEN_FOLDS_PATH,
} from '@/modules/buyers/helpers/curtain';
import type { StageSize } from '@/modules/buyers/types/helpers';

// All times are parts of the scene.

const TITLE_LEAVES_UNTIL = 0.3;
const CURTAIN = { TIED_FROM: 0.16, OPEN_AT: 0.34 };
const DIMMED = 0.3;
/** As in `stage-audience.css`. */
const ARMS_DOWN = 75;
/** Counted from 0. */
const LAST_AT_FIRST = 2;
/** The part of the stage between the first word and the heads of the audience. */
const VISIBLE_HEIGHT = 0.69;
const SIDE_MARGIN = 48;
const TURNS = { FROM: 0.34, UNTIL: 0.88 };
const TURN_TIME = (TURNS.UNTIL - TURNS.FROM) / STAGE_WORDS.length;
const LIGHT_TIME = 0.05;
const ROLL_TIME = 0.08;
const ALL_LIT_AT = 0.98;

const turnOf = (kind: EventKind): number =>
  TURNS.FROM + STAGE_WORDS.findIndex((word) => word.kind === kind) * TURN_TIME;

export const playEventKinds = (scene: HTMLElement, { isWide, scrub }: SceneScreen): StopScene => {
  const stretch = isWide
    ? { trigger: scene, start: whenPinned(scene), end: 'bottom bottom' }
    : { trigger: scene, start: 'top 60%', end: 'top top' };
  const timeline = gsap.timeline({
    defaults: { ease: 'sine.inOut' },
    scrollTrigger: { ...stretch, scrub, invalidateOnRefresh: true },
  });
  openCurtain(timeline, scene);
  lightWords(timeline);
  if (isWide) {
    rollWords(timeline, scene);
  }
  moveAudience(timeline);
  fillStretch(timeline);

  const words = scene.querySelector('.event-kinds-words')!;
  followScroll(stretch, (progress) => words.toggleAttribute('data-playing', progress < ALL_LIT_AT));
  // Whoever comes with the keyboard is not left behind the curtain
  const openForKeyboard = ({ target }: Event) => {
    if ((target as Element).matches(':focus-visible')) {
      scrollTo(0, timeline.scrollTrigger!.end);
    }
  };
  words.addEventListener('focusin', openForKeyboard);
  return () => {
    words.removeEventListener('focusin', openForKeyboard);
    words.removeAttribute('data-playing');
  };
};

const openCurtain = (timeline: gsap.core.Timeline, scene: HTMLElement): void => {
  const drawing = scene.querySelector<SVGSVGElement>('.event-kinds-curtain')!;
  const measure = () => measureStage(scene.querySelector('.event-kinds')!, drawing);
  const duration = CURTAIN.OPEN_AT;
  timeline.fromTo(
    '.curtain-cloths',
    { attr: { d: () => closedCurtainPath(measure()) } },
    { attr: { d: CURTAIN_PATH }, duration },
    0,
  );
  timeline.fromTo(
    '.curtain-folds',
    { attr: { d: () => foldsPath(measure()) } },
    { attr: { d: HIDDEN_FOLDS_PATH }, duration },
    0,
  );
  timeline.fromTo(
    '.curtain-band',
    { scaleX: 0 },
    {
      scaleX: 1,
      duration: CURTAIN.OPEN_AT - CURTAIN.TIED_FROM,
      transformOrigin: '0 50%',
      ease: 'none',
    },
    CURTAIN.TIED_FROM,
  );
  // On a phone the title stands beside the curtain, and stays
  if (matchMedia(MEDIA.DESKTOP).matches) {
    timeline.fromTo(
      '.event-kinds-title',
      { xPercent: 0, opacity: 1 },
      { xPercent: -110, duration: TITLE_LEAVES_UNTIL },
      0,
    );
  }
};

/** The light goes from word to word, and in the end it is on for all of them. */
const lightWords = (timeline: gsap.core.Timeline): void => {
  const words = gsap.utils.toArray<SVGElement>('.event-kinds-words svg');
  for (const [index, word] of words.entries()) {
    const turn = TURNS.FROM + index * TURN_TIME;
    timeline.fromTo(word, { opacity: DIMMED }, { opacity: 1, duration: LIGHT_TIME }, turn);
    timeline.to(word, { opacity: DIMMED, duration: LIGHT_TIME }, turn + TURN_TIME);
    timeline.to(word, { opacity: 1, duration: LIGHT_TIME }, ALL_LIT_AT - LIGHT_TIME);
  }
};

/** Close up there is room for three. The others come up from behind the audience, and then all five are in the picture. */
const rollWords = (timeline: gsap.core.Timeline, scene: HTMLElement): void => {
  const stage = scene.querySelector<HTMLElement>('.event-kinds')!;
  const words = scene.querySelector<HTMLElement>('.event-kinds-words')!;
  const closeUp = () =>
    Math.min(
      (stage.clientWidth - words.offsetLeft - SIDE_MARGIN) / words.clientWidth,
      (stage.clientHeight * VISIBLE_HEIGHT) / lowerEdgeOf(words, LAST_AT_FIRST),
    );
  const yWithInSight = (word: number) =>
    Math.min(0, stage.clientHeight * VISIBLE_HEIGHT - lowerEdgeOf(words, word) * closeUp());
  timeline.fromTo(words, { scale: closeUp, y: 0 }, { scale: closeUp, y: 0, duration: 0.01 }, 0);
  for (let word = LAST_AT_FIRST + 1; word < STAGE_WORDS.length; word++) {
    timeline.to(
      words,
      { y: () => yWithInSight(word), duration: ROLL_TIME },
      TURNS.FROM + word * TURN_TIME - ROLL_TIME / 2,
    );
  }
  timeline.to(words, { scale: 1, y: 0, duration: ALL_LIT_AT - TURNS.UNTIL }, TURNS.UNTIL);
};
const lowerEdgeOf = (words: HTMLElement, word: number): number => {
  const { offsetTop, offsetHeight } = words.children[word] as HTMLElement;
  return offsetTop + offsetHeight;
};

/** It laughs, sits still, puts its hands up for the music, dances, and climbs. */
const moveAudience = (timeline: gsap.core.Timeline): void => {
  const everybody = '.stage-audience svg';
  const oddOnes = `${everybody}:nth-child(odd)`;
  const evenOnes = `${everybody}:nth-child(even)`;
  const duringTurnOf = (kind: EventKind, who: string, keyframes: gsap.TweenVars['keyframes']) =>
    timeline.to(who, { keyframes, duration: TURN_TIME }, turnOf(kind));
  duringTurnOf('comedy', oddOnes, { rotation: [0, 7, -7, 7, 0] });
  duringTurnOf('comedy', evenOnes, { rotation: [0, -7, 7, -7, 0] });
  duringTurnOf('theatre', everybody, { yPercent: [0, 7, 7, 7, 0] });
  duringTurnOf('music', everybody, { rotation: [0, 4, -4, 4, 0] });
  duringTurnOf('festival', everybody, { rotation: [0, 9, -9, 9, 0] });
  duringTurnOf('outdoors', oddOnes, { yPercent: [0, -9, 0, -9, 0] });
  duringTurnOf('outdoors', evenOnes, { yPercent: [0, 0, -9, 0, 0] });
  timeline.fromTo(
    '.raised-arms',
    { y: ARMS_DOWN },
    { y: 0, duration: LIGHT_TIME },
    turnOf('music'),
  );
  timeline.to('.raised-arms', { y: ARMS_DOWN, duration: LIGHT_TIME }, turnOf('festival'));
};

/** In the units of the drawing. */
const measureStage = (stage: Element, drawing: SVGSVGElement): StageSize => {
  const stageBox = stage.getBoundingClientRect();
  const drawingBox = drawing.getBoundingClientRect();
  const unit = drawing.clientHeight / CURTAIN_HEIGHT;
  return {
    right: (innerWidth - drawingBox.left) / unit,
    top: (stageBox.top - drawingBox.top) / unit + CURTAIN_TOP,
    bottom: (stageBox.bottom - drawingBox.top) / unit + CURTAIN_TOP,
  };
};
