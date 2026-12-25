'use client';

import { gsap } from 'gsap';
import { type KeyboardEvent, useReducer, useState } from 'react';
import { Button } from '@/common/components/button';
import { Queue } from '@/common/components/queue';
import { formatCountdown } from '@/common/helpers/format';
import { play } from '@/common/helpers/sound';
import { useEvery } from '@/common/hooks/use-every';
import { Awning } from '@/modules/landing/components/street';
import { useYou } from '@/modules/landing/components/you';
import { FIRST_SEAT, HOLD_SECONDS, SEAT_COUNT, SEATS_IN_ROW } from '@/modules/landing/constants';
import { openSale, rowAndNumber, type Sale, type SaleAction, seatWords, sell } from '@/modules/landing/helpers/sale';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';
import { useVisible } from '@/modules/landing/hooks/use-visible';

const RIVAL_MS = 850;
/** The others buy a few seats while the visitor looks, and then leave them alone. */
const RIVALS = 5;
/** Strokes on the sill: one for every twenty seconds. */
const STROKES = 24;
const SEATS = Array.from({ length: SEAT_COUNT }, (_, seat) => seat);
const ROWS = SEATS.filter((seat) => seat % SEATS_IN_ROW === 0);
const MOVES: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -SEATS_IN_ROW, ArrowDown: SEATS_IN_ROW };

/** On the slip out of the counter, and ticked there one by one. */
const STEPS = ['Tap the seat you want.', `It's held for ${HOLD_SECONDS / 60} minutes.`, 'See the full amount, then pay.'];

/** The counter from close by. Its window is a seat map that sells. */
export function YourTurn() {
  const { sit } = useYou();
  const [sale, act] = useReducer(sell, undefined, openSale);
  const [reached, setReached] = useState(FIRST_SEAT);
  const [rivals, setRivals] = useState(0);
  const [quicker, setQuicker] = useState(false);
  const [counter, visible] = useVisible<HTMLDivElement>();
  const slip = useScrollScene<HTMLDivElement>((feeds, { scrub }) => {
    gsap.from(feeds.firstElementChild, { yPercent: -104, scrollTrigger: { trigger: feeds, start: 'top 95%', end: 'top 55%', scrub } });
  });

  useEvery(RIVAL_MS, visible && rivals < RIVALS, () => {
    setRivals((count) => count + 1);
    act({ type: 'rival', random: Math.random() });
  });
  useEvery(1_000, visible && sale.stage === 'held', () => act({ type: 'second' }));

  const pick = (seat: number) => {
    setReached(seat);
    const taken = sale.taken.includes(seat);
    setQuicker(taken);
    if (sale.stage === 'paid') return;
    play(taken ? 'limit' : 'seat');
    act({ type: 'pick', seat });
  };
  const move = (event: KeyboardEvent<HTMLButtonElement>, seat: number) => {
    const to = seat + (MOVES[event.key] ?? 0);
    if (to === seat || to < 0 || to >= SEAT_COUNT) return;
    event.preventDefault();
    setReached(to);
    event.currentTarget.closest('[data-seats]')?.querySelector<HTMLButtonElement>(`[data-seat="${to}"]`)?.focus();
  };
  const answer = (type: 'hold' | 'pay' | 'drop' | 'again') => {
    setQuicker(false);
    act({ type });
    if (type === 'pay') sit(sale.mine);
    if (type === 'again') sit(null);
    if (type === 'hold') play('hold');
  };

  const done = stepsDone(sale);

  return (
    <section aria-labelledby="turn-title" data-stop data-turn className="night full turn">
      <div ref={counter} className="booth">
        <Awning id="booth-awning" />
        <p aria-hidden className="booth-sign">
          Tickets
        </p>
        <fieldset className="booth-window" data-seats>
          <legend className="sr-only">Forty seats of a pretend sale. Move with the arrow keys, choose with Enter.</legend>
          <p aria-hidden className="booth-stage">
            Stage
          </p>
          {ROWS.map((first) => (
            <div key={first} className="booth-row">
              <span aria-hidden>{rowAndNumber(first).row}</span>
              {SEATS.slice(first, first + SEATS_IN_ROW).map((seat) => {
                const state = stateOf(sale, seat);
                return (
                  <button
                    key={seat}
                    type="button"
                    data-seat={seat}
                    data-state={state}
                    tabIndex={seat === reached ? 0 : -1}
                    aria-pressed={state === 'mine'}
                    aria-disabled={state === 'taken' || sale.stage === 'paid'}
                    aria-label={`${seatWords(seat)}, ${state === 'taken' ? 'taken' : 'free'}`}
                    onClick={() => pick(seat)}
                    onKeyDown={(event) => move(event, seat)}
                  >
                    <i />
                  </button>
                );
              })}
            </div>
          ))}
        </fieldset>
        <div className="booth-sill">
          <Sill sale={sale} quicker={quicker} onAnswer={answer} />
        </div>
      </div>
      <div className="turn-words">
        <h2 id="turn-title" className="headline">
          Your turn. Pick a seat.
        </h2>
      </div>
      <div className="turn-slip">
        <div ref={slip} className="feeds">
          <div className="receipt">
            <div className="receipt-paper px-6 pt-7 pb-9">
              <p className="display text-2xl">{sale.mine === null ? 'No seat yet' : seatWords(sale.mine)}</p>
              <ol className="turn-steps">
                {STEPS.map((step, i) => (
                  <li key={step} data-done={i < done}>
                    <span className="display">{i + 1}</span>
                    {step}
                    {i < done && <span className="sr-only">, done</span>}
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-[0.9375rem] leading-snug">{sale.stage === 'paid' ? 'Pretend money. Keep yours.' : 'Pretend sale. No money moves.'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function stateOf({ taken, mine }: Sale, seat: number): 'free' | 'taken' | 'mine' {
  if (seat === mine) return 'mine';
  return taken.includes(seat) ? 'taken' : 'free';
}

function stepsDone({ stage, mine }: Sale): number {
  switch (stage) {
    case 'paid':
      return STEPS.length;
    case 'held':
      return 2;
    case 'choosing':
      return mine === null ? 0 : 1;
    case 'lapsed':
      return 0;
  }
}

interface SillProps {
  sale: Sale;
  quicker: boolean;
  onAnswer(type: Exclude<SaleAction['type'], 'pick' | 'rival' | 'second'>): void;
}

/** What the counter says, and the one or two answers to it. */
function Sill({ sale: { stage, mine, secondsLeft }, quicker, onAnswer }: SillProps) {
  switch (stage) {
    case 'held':
      return (
        <>
          <p className="booth-says">
            {quicker ? 'Somebody was quicker.' : 'Held for you.'}
            <span role="timer" className="display figures">
              {formatCountdown(secondsLeft)}
            </span>
          </p>
          <Queue total={STROKES} left={Math.ceil((secondsLeft / HOLD_SECONDS) * STROKES)} className="order-last basis-full" />
          <Button className="land-dark" onClick={() => onAnswer('pay')}>
            Pay with pretend money
          </Button>
          <button type="button" className="min-h-11 font-bold underline underline-offset-4" onClick={() => onAnswer('drop')}>
            Let it go
          </button>
        </>
      );
    case 'paid':
      return (
        <>
          <p className="booth-says">{seatWords(mine!)} is yours.</p>
          <Button className="land-dark" onClick={() => onAnswer('again')}>
            Start over
          </Button>
        </>
      );
    case 'lapsed':
      return <p className="booth-says">Time is up. The seat is free again.</p>;
    case 'choosing':
      return (
        <>
          <p className="booth-says">{sayWhileChoosing(mine, quicker)}</p>
          {mine !== null && (
            <Button className="land-dark" onClick={() => onAnswer('hold')}>
              Hold this seat
            </Button>
          )}
        </>
      );
  }
}

function sayWhileChoosing(mine: number | null, quicker: boolean): string {
  if (quicker) return 'Somebody was quicker.';
  return mine === null ? 'Pick a free seat.' : `${seatWords(mine)}. It is free.`;
}
