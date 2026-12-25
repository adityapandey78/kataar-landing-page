'use client';

import { type CSSProperties, useEffect, useEffectEvent, useRef, useState } from 'react';
import { Button } from '@/common/components/button';
import { formatCount } from '@/common/helpers/format';
import { play } from '@/common/helpers/sound';
import { useAfter } from '@/common/hooks/use-after';
import { useEvery } from '@/common/hooks/use-every';
import { Person } from '@/modules/landing/components/person';
import { useQueue, useYou } from '@/modules/landing/components/you';
import { movesLess } from '@/modules/landing/hooks/use-scroll-scene';

/** What goes in while the page is closed. */
const MEANWHILE = 82;
const COUNT_MS = 60;
const COUNTS = 34;
const COUNT_FROM_MS = 1_150;
const OPEN_AFTER_MS = 4_300;
const PARTING_MS = 460;
/** Of the screen, so that the words and the phone have room over them. */
const MOST_HEIGHT = 0.42;

/** Shuts the whole page on the visitor, who is the only one still lit. Then their phone shows that the queue went on without them. */
export function ClosePage() {
  const { ahead } = useQueue();
  const { hurry } = useYou();
  const dialog = useRef<HTMLDialogElement>(null);
  const [stage, setStage] = useState<'open' | 'shut' | 'parting'>('open');
  const [counted, setCounted] = useState(0);
  const [before, setBefore] = useState(ahead);
  const [spot, setSpot] = useState<CSSProperties>({});
  const [back, setBack] = useState(false);

  const target = Math.max(1, before - MEANWHILE);
  const shown = Math.round(before + ((target - before) * counted) / COUNTS);

  const shut = () => {
    const you = document.querySelector('[data-lit]')!.getBoundingClientRect();
    const height = Math.min(you.height, innerHeight * MOST_HEIGHT);
    setSpot({ '--x': `${you.left + you.width / 2}px`, '--h': `${height}px`, '--under': `${0.12 * height}px` } as CSSProperties);
    setBefore(ahead);
    setCounted(movesLess() ? COUNTS : 0);
    setStage('shut');
    dialog.current?.showModal();
    play('stamp');
  };
  const part = () => {
    if (stage !== 'shut') return;
    // Behind the shutters, so the queue is already shorter when they open
    hurry(MEANWHILE);
    setCounted(COUNTS);
    setBack(true);
    setStage('parting');
  };

  useEffect(() => {
    if (stage !== 'parting') return;
    const timer = setTimeout(() => dialog.current?.close(), movesLess() ? 0 : PARTING_MS);
    return () => clearTimeout(timer);
  }, [stage]);

  const running = useAfter(COUNT_FROM_MS, stage === 'shut');
  useEvery(COUNT_MS, running && counted < COUNTS, () => setCounted((times) => times + 1));

  const open = useEffectEvent(part);
  useEffect(() => {
    // Whoever wants no movement opens it themselves
    if (stage !== 'shut' || movesLess()) return;
    const timer = setTimeout(() => open(), OPEN_AFTER_MS);
    return () => clearTimeout(timer);
  }, [stage]);

  return (
    <>
      <Button onClick={shut} className="land-dark">
        Close the page
      </Button>
      <output className={back ? 'basis-full font-bold' : 'sr-only'}>{back && `Welcome back. ${formatCount(ahead)} ahead. Place kept.`}</output>
      <dialog
        ref={dialog}
        aria-label="Page closed"
        className="shut"
        data-stage={stage}
        style={spot}
        onCancel={(event) => {
          event.preventDefault();
          part();
        }}
        onClose={() => setStage('open')}
      >
        <div className="shut-half" />
        <div className="shut-half shut-lower" />
        <div className="shut-phone">
          <p className="figures">
            <span className="display">{formatCount(shown)}</span> ahead
          </p>
        </div>
        <Person className="shut-you" />
        <div className="shut-words">
          <p className="display">Page closed.</p>
          <p className="say">The queue goes on, with your place in it.</p>
          <Button className="land-paper" onClick={part}>
            Open it again
          </Button>
        </div>
      </dialog>
    </>
  );
}
