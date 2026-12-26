'use client';

import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { Button } from 'react-aria-components/Button';
import { I18nProvider } from 'react-aria-components/I18nProvider';
import { Popover } from 'react-aria-components/Popover';
import { placeUnder } from '@/common/helpers/drop-place';
import { replayEarlyPress } from '@/common/helpers/early-press';
import { prefersReducedMotion } from '@/common/helpers/motion';
import type { PopupProps } from '@/common/types/components';
import '@/common/components/controls.css';

const GAP_BELOW = 6;
/** Over the control, the popup also stays clear of the control's name. */
const GAP_ABOVE = 36;

/** Our language, whatever the device speaks. */
export const AriaProviders = ({ children }: { children: ReactNode }) => (
  <I18nProvider locale="en-IN">{children}</I18nProvider>
);

/** It stands in the library's `Select`, which opens and closes it. */
export const DropPopup = ({ buttonRef, title, children }: PopupProps) => {
  const [place, setPlace] = useState<{ isAbove: boolean; room?: number }>({ isAbove: false });
  // How much room it needs is only known when it is there
  const placePopup = useCallback(
    (popup: HTMLElement | null) => {
      if (popup) {
        setPlace(makeRoom(buttonRef.current!, popup));
      }
    },
    [buttonRef],
  );
  return (
    <Popover
      ref={placePopup}
      aria-label={title}
      data-over=""
      className="drop"
      placement={place.isAbove ? 'top start' : 'bottom start'}
      offset={place.isAbove ? GAP_ABOVE : GAP_BELOW}
      shouldFlip={false}
      style={{ '--room': place.room && `${place.room}px` } as CSSProperties}
    >
      <p aria-hidden className="drop-title">
        {title}
      </p>
      {children}
    </Popover>
  );
};

const makeRoom = (control: HTMLElement, popup: HTMLElement) => {
  const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
  const { scrollBy, isAbove, room } = placeUnder(control.getBoundingClientRect(), {
    neededHeight: popup.offsetHeight,
    windowHeight: window.innerHeight,
    scrollableHeight: scrollHeight - clientHeight - scrollTop,
  });
  // Asked of our styles, because the library's `position` is not the last one yet
  const isSheet = getComputedStyle(popup).getPropertyValue('--is-sheet') !== '';
  if (!isSheet) {
    window.scrollBy({ top: scrollBy, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  }
  return { isAbove, room };
};

export const DropButton = ({
  id,
  buttonRef,
  valueText,
  valueArt,
}: {
  id: string;
  buttonRef: RefObject<HTMLButtonElement | null>;
  valueText: string;
  valueArt?: ReactNode;
}) => {
  useEffect(() => replayEarlyPress(buttonRef.current), [buttonRef]);
  return (
    <Button ref={buttonRef} className="field drop-button">
      {valueArt}
      <span id={`${id}-shown`} className={valueArt ? 'sr-only' : 'truncate'}>
        {valueText}
      </span>
    </Button>
  );
};
