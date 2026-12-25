'use client';

import { gsap } from 'gsap';
import { useMemo, useState } from 'react';
import { Button } from '@/common/components/button';
import { Queue } from '@/common/components/queue';
import { EntryCode, SeatNumbers, TicketObject } from '@/common/components/ticket';
import { formatCountdown } from '@/common/helpers/format';
import { qrPath } from '@/common/helpers/qr';
import { useEvery } from '@/common/hooks/use-every';
import { useYou } from '@/modules/landing/components/you';
import { FIRST_SEAT, SHOW, TICKET_CODE_SECONDS } from '@/modules/landing/constants';
import { rowAndNumber } from '@/modules/landing/helpers/sale';
import { useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';
import { useVisible } from '@/modules/landing/hooks/use-visible';

/** The first code has nearly run out, so that nobody has to wait to see one change. */
const FIRST_LEFT = 6;

/** The ticket out of the counter, with a code that never stays the same. */
export function LiveTicket() {
  const [seconds, setSeconds] = useState(TICKET_CODE_SECONDS - FIRST_LEFT);
  const [shotOf, setShotOf] = useState<number | null>(null);
  const [area, visible] = useVisible<HTMLDivElement>();
  const slot = useScrollScene<HTMLDivElement>((counter, { wide, scrub }) => {
    gsap.from('.slot-ticket', { yPercent: -101, scrollTrigger: { trigger: counter, start: wide ? 'top 65%' : 'top 85%', end: wide ? 'top 8%' : 'top 30%', scrub } });
  });
  useEvery(1_000, visible, () => setSeconds((value) => value + 1));

  const code = Math.floor(seconds / TICKET_CODE_SECONDS);
  const left = TICKET_CODE_SECONDS - (seconds % TICKET_CODE_SECONDS);
  const stale = shotOf !== null && shotOf !== code;

  return (
    <section aria-labelledby="ticket-title" data-stop className="on-rani full relative overflow-clip">
      <div ref={area} className="wide ticket-scene">
        <h2 id="ticket-title" className="headline">
          This ticket never sits still.
        </h2>
        <p className="say">The entry code changes every {TICKET_CODE_SECONDS} seconds. All your tickets are on your phone, in one place.</p>
        <div>
          <div className="flex flex-wrap items-center gap-3.5">
            <Shoot stale={stale} shot={shotOf !== null} onShoot={() => setShotOf(code)} onSkip={() => setSeconds((code + 1) * TICKET_CODE_SECONDS)} onAgain={() => setShotOf(null)} />
          </div>
          <output className="figures mt-4 block min-h-[1.5em] text-lg font-bold">{shotOf !== null && (stale ? 'Old code. Nice picture, though.' : 'Your screenshot. Fresh until the code changes.')}</output>
          <p className="sr-only">A sample ticket feeds out of the counter, its code counting down.</p>
        </div>
        <div ref={slot} className="slot">
          <div className="slot-ticket">
            <Pass code={code} left={left} />
          </div>
          {shotOf !== null && (
            <div className="land-shot" data-stale={stale}>
              <div aria-hidden inert>
                <Pass code={shotOf} left={null} />
              </div>
              {stale && <p className="stamp land-stamp display !text-nowrap">Old code</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface ShootProps {
  shot: boolean;
  stale: boolean;
  onShoot(): void;
  onSkip(): void;
  onAgain(): void;
}

/** One button that changes its name, so the keyboard stays where it is. */
function Shoot({ shot, stale, onShoot, onSkip, onAgain }: ShootProps) {
  if (stale) {
    return (
      <Button className="land-dark" onClick={onAgain}>
        Start over
      </Button>
    );
  }
  return (
    <Button className="land-dark" onClick={shot ? onSkip : onShoot}>
      {shot ? 'Skip to the next code' : 'Take a screenshot'}
    </Button>
  );
}

function Pass({ code, left }: { code: number; left: number | null }) {
  const { seat } = useYou();
  const { row, number } = rowAndNumber(seat ?? FIRST_SEAT);
  const qr = useMemo(() => qrPath(`Kataar sample ticket, not valid anywhere. Code ${code}`), [code]);
  return (
    <TicketObject event={SHOW}>
      <div className="flex items-end justify-between gap-5">
        <p className="pb-1 leading-tight font-semibold">Sample ticket</p>
        <SeatNumbers row={row} number={number} />
      </div>
      <EntryCode key={code} qr={qr} label="Sample entry code" className="new-code mt-4 w-full rounded bg-white" />
      <Queue total={TICKET_CODE_SECONDS} left={left ?? TICKET_CODE_SECONDS} className="mt-4 !h-3.5" />
      <p className="figures mt-2 text-[0.9375rem] font-semibold">{left === null ? 'A picture of a code' : `New code in ${formatCountdown(left)}`}</p>
    </TicketObject>
  );
}
