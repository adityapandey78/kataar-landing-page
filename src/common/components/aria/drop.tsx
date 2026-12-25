'use client';
import { type CSSProperties, type ReactNode, type RefObject, useCallback, useEffect, useState } from 'react';
import { Button } from 'react-aria-components/Button';
import { Popover } from 'react-aria-components/Popover';
import { placeUnder } from '@/common/helpers/drop-place';
import { answerPress } from '@/common/helpers/early-press';
import '@/common/components/controls.css';

/** Between a control and what opens at it. */
const GAP = 6;
/** Over the control, it also stays clear of the control's name. */
const GAP_ABOVE = 36;

interface PopupProps {
  /** The control it opens at. */
  button: RefObject<HTMLButtonElement | null>;
  /** Said at the top of the sheet on a phone, where the control is far away. */
  title: string;
  children: ReactNode;
}

/** What opens at a control: under it, and on a phone a sheet from below. It stands in the library's `Select`, which opens and closes it. */
export function DropPopup({ button, title, children }: PopupProps) {
  const [place, setPlace] = useState<{ above: boolean; room?: number }>({ above: false });
  // How much room it needs is only known when it is there
  const shown = useCallback(
    (popup: HTMLElement | null) => {
      if (popup) setPlace(makeRoom(button.current!, popup));
    },
    [button],
  );
  return (
    <Popover
      ref={shown}
      aria-label={title}
      data-over=""
      className="drop"
      placement={place.above ? 'top start' : 'bottom start'}
      offset={place.above ? GAP_ABOVE : GAP}
      shouldFlip={false}
      style={{ '--room': place.room && `${place.room}px` } as CSSProperties}
    >
      <p aria-hidden className="drop-title">
        {title}
      </p>
      {children}
    </Popover>
  );
}

/** Moves the page if the popup has too little room under its control. A sheet has its own place. */
function makeRoom(control: HTMLElement, popup: HTMLElement) {
  const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
  const { scroll, ...place } = placeUnder(control.getBoundingClientRect(), { need: popup.offsetHeight, window: window.innerHeight, canScroll: scrollHeight - clientHeight - scrollTop });
  // Asked of our styles, because the library's `position` is not the last one yet
  const isSheet = getComputedStyle(popup).getPropertyValue('--is-sheet') !== '';
  if (!isSheet) window.scrollBy({ top: scroll, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  return place;
}

/** A button that shows what is chosen. */
export function DropButton({ id, button, shown }: { id: string; button: RefObject<HTMLButtonElement | null>; shown: string }) {
  useEffect(() => answerPress(button.current), [button]);
  return (
    <Button ref={button} className="field drop-button">
      <span id={`${id}-shown`} className="truncate">
        {shown}
      </span>
    </Button>
  );
}
