'use client';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type CSSProperties, useState } from 'react';
import { Button } from '@/common/components/button';
import { play } from '@/common/helpers/sound';
import { useEvery } from '@/common/hooks/use-every';
import { Words } from '@/modules/landing/components/group';
import { Person } from '@/modules/landing/components/person';
import { UnclesPoster } from '@/modules/landing/components/printed';
import { UNCLE } from '@/modules/landing/constants';
import { lookOf } from '@/modules/landing/helpers/crowd';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const BUYERS = 240;
const IN_SIGHT = Array.from({ length: 8 }, (_, person) => person);
/** By hand it takes about two and a half seconds. */
const [AT_ONCE, EVERY_MS] = [4, 40];
/** The part of the scroll in which the money goes back. */
const [FROM, TO] = [0.2, 0.9];

/** The button that was pressed is gone, so the keyboard goes on with the one in its place. */
const focus = (button: HTMLButtonElement | null) => button?.focus({ preventScroll: true });

/** What the visitor is at. `scroll`: nothing pressed yet, and the scroll plays it. */
type Stage = 'scroll' | 'asked' | 'kept' | 'pressed';

/** The refunds run down the queue. */
export function RefundAll() {
  const [stage, setStage] = useState<Stage>('scroll');
  const [refunded, setRefunded] = useState(BUYERS);
  const [cancelled, setCancelled] = useState(true);
  const scene = useScrollScene<HTMLElement>(
    (section) => {
      const pay = ({ progress }: ScrollTrigger) => {
        setCancelled(progress > FROM / 2);
        setRefunded(Math.round(Math.min(1, Math.max(0, (progress - FROM) / (TO - FROM))) * BUYERS));
      };
      const watch = ScrollTrigger.create({ trigger: section, start: 'top 60%', end: 'bottom bottom', onUpdate: pay, onRefresh: pay });
      section.querySelector('.scene-press')!.addEventListener('click', () => watch.kill(), { once: true });
    },
    () => {
      setCancelled(true);
      setRefunded(BUYERS);
    },
  );
  const running = stage === 'pressed' && refunded < BUYERS;
  useEvery(EVERY_MS, running, () => setRefunded(Math.min(BUYERS, refunded + AT_ONCE)));
  const show = (next: Stage, off: boolean) => {
    setStage(next);
    setCancelled(off);
    setRefunded(0);
    play(off ? 'drop' : 'seat');
  };
  return (
    <section ref={scene} aria-labelledby="refund-title" data-stop data-rest className="dusk full refunds">
      <div className="scene">
        <Words id="refund-title" title="One press refunds the whole room." says="Everyone who paid online gets an email and all their money back, so you only have to tell Uncle.">
          <div className="scene-press">
            {stage === 'asked' ? (
              <fieldset className="refund-question">
                <legend>Cancel {UNCLE.name}?</legend>
                <p>This cannot be undone.</p>
                <Button tone="rani" onClick={() => show('pressed', true)}>
                  Cancel this event
                </Button>
                <Button ref={focus} className="land-paper" onClick={() => show('kept', false)}>
                  Keep it
                </Button>
              </fieldset>
            ) : (
              <>
                <Button key={stage} tone="rani" ref={stage === 'scroll' ? undefined : focus} disabled={running} onClick={() => (stage === 'pressed' ? show('kept', false) : show('asked', false))}>
                  {stage === 'pressed' ? 'Start over' : 'Cancel this event'}
                </Button>
                {/* Said once it is done, and not two hundred times */}
                <p aria-live={running ? 'off' : 'polite'} className="figures refund-count">
                  {cancelled && (refunded < BUYERS ? `${refunded} of ${BUYERS} refunded. It goes on without you.` : `All ${BUYERS} refunded. That leaves Uncle.`)}
                </p>
              </>
            )}
          </div>
        </Words>
        <div className="refund-proof">
          <p>In our test we cancelled an event with 1,000 orders and stopped the server halfway. Every order was refunded exactly once.</p>
          <p>Test payments, on one laptop. Cash you took at the door you give back yourself.</p>
        </div>
        <p className="sr-only">One press, and the refunds run down the queue until all 240 people have their money back.</p>
        <div aria-hidden className="refund-room">
          <UnclesPoster stamp={cancelled ? 'Cancelled' : undefined} />
          <ul>
            {IN_SIGHT.map((person) => (
              <li key={person} data-paid={refunded >= ((person + 1) * BUYERS) / IN_SIGHT.length} style={{ '--i': person } as CSSProperties}>
                <b className="tag figures">₹1,035.40 back</b>
                <Person look={lookOf(person + 3, 'blue')} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
