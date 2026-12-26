'use client';

import { gsap } from 'gsap';
import { GROUND } from '@/common/constants/ground';
import { seatName } from '@/common/helpers/seat-name';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import { Awning } from '@/modules/buyers/components/awning';
import { CounterAnswer } from '@/modules/buyers/components/counter-answer';
import { SeatGrid } from '@/modules/buyers/components/seat-grid';
import { HOLD_SECONDS, SALE_STAGE } from '@/modules/buyers/constants/sale';
import { useIsVisible } from '@/modules/buyers/hooks/use-is-visible';
import { usePretendSale } from '@/modules/buyers/hooks/use-pretend-sale';
import type { Sale } from '@/modules/buyers/types/helpers';
import '@/modules/buyers/components/seat-picker.css';

const STEPS = [
  'Tap the seat you want.',
  `It's held for ${HOLD_SECONDS / 60} minutes.`,
  'See the full amount, then pay.',
];

export const SeatPicker = () => {
  const [boothRef, isBoothVisible] = useIsVisible<HTMLDivElement>();
  const { sale, wasTooLate, pickSeat, answer } = usePretendSale(isBoothVisible);
  return (
    <section aria-labelledby="seat-title" className={`${GROUND.BLACK} full-height seat-picker`}>
      <div ref={boothRef} className="booth">
        <Awning />
        <p aria-hidden className="booth-sign">
          Tickets
        </p>
        <SeatGrid sale={sale} onPick={pickSeat} />
        <div className="booth-sill">
          <CounterAnswer sale={sale} wasTooLate={wasTooLate} onAnswer={answer} />
        </div>
      </div>
      <div className="seat-picker-text">
        <h2 id="seat-title" className="headline">
          Where would you sit?
        </h2>
      </div>
      <div className="seat-picker-slip">
        <StepsSlip sale={sale} />
      </div>
    </section>
  );
};

const StepsSlip = ({ sale }: { sale: Sale }) => {
  const slipRef = useScrollScene<HTMLDivElement>((slip, { scrub }) => {
    gsap.from(slip.firstElementChild, {
      yPercent: -104,
      scrollTrigger: { trigger: slip, start: 'top 95%', end: 'top 55%', scrub },
    });
  });
  const doneCount = countDoneSteps(sale);
  return (
    <div ref={slipRef} className="slip-slot">
      <div className="receipt">
        <div className="receipt-paper px-6 pt-7 pb-9">
          <p className="display text-2xl">
            {sale.visitorSeat === null ? 'No seat yet' : seatName(sale.visitorSeat)}
          </p>
          <ol className="seat-picker-steps">
            {STEPS.map((step, index) => (
              <li key={step} data-done={index < doneCount}>
                <span className="display">{index + 1}</span>
                {step}
                {index < doneCount && <span className="sr-only">, done</span>}
              </li>
            ))}
          </ol>
          <p className="mt-4 text-[0.9375rem] leading-snug">
            {sale.stage === SALE_STAGE.PAID
              ? 'Pretend money. Keep yours.'
              : 'Pretend sale. No money moves.'}
          </p>
        </div>
      </div>
    </div>
  );
};

const countDoneSteps = ({ stage, visitorSeat }: Sale): number => {
  switch (stage) {
    case SALE_STAGE.PAID:
      return STEPS.length;
    case SALE_STAGE.HELD:
      return 2;
    case SALE_STAGE.CHOOSING:
      return visitorSeat === null ? 0 : 1;
    case SALE_STAGE.LAPSED:
      return 0;
  }
};
