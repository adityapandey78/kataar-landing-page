'use client';

import type { CSSProperties } from 'react';
import { Button } from '@/common/components/button';
import { ConcertPoster } from '@/common/components/concert-poster';
import { Person } from '@/common/components/person';
import { SceneText } from '@/common/components/scene-text';
import { CONCERT } from '@/common/constants/example-shows';
import { GROUND } from '@/common/constants/ground';
import { BUTTON_TONE } from '@/common/constants/looks';
import { CONCERT_FULL_PRICE } from '@/common/helpers/concert-price';
import { guestLook } from '@/common/helpers/guest-look';
import { range } from '@/common/helpers/range';
import { REFUND_STAGE, type RefundStage } from '@/modules/organizers/constants/refund-stage';
import { REFUND_COUNT, useRefundDemo } from '@/modules/organizers/hooks/use-refund-demo';
import '@/modules/organizers/components/refund-everyone.css';

const VISIBLE_BUYERS = range(8);

export const RefundEveryone = () => {
  const { sceneRef, stage, refundedCount, isCancelled, isRefunding, goTo } = useRefundDemo();
  const progressText =
    refundedCount < REFUND_COUNT
      ? `${refundedCount} of ${REFUND_COUNT} refunded. It goes on without you.`
      : `All ${REFUND_COUNT} refunded. That leaves Uncle.`;
  return (
    <section
      ref={sceneRef}
      aria-labelledby="refund-title"
      className={`${GROUND.PAPER} full-height refund-everyone`}
    >
      <div className="scene">
        <SceneText
          titleId="refund-title"
          title="One press refunds the whole room."
          text="Everyone who paid online gets an email and all their money back, so you only have to tell Uncle."
        >
          <div className="scene-controls">
            {stage === REFUND_STAGE.ASKED ? (
              <CancelQuestion onAnswer={goTo} />
            ) : (
              <>
                <CancelButton stage={stage} isDisabled={isRefunding} onPress={goTo} />
                <p aria-live={isRefunding ? 'off' : 'polite'} className="figures refund-count">
                  {isCancelled && progressText}
                </p>
              </>
            )}
          </div>
        </SceneText>
        <div className="refund-proof">
          <p>
            In our test we cancelled an event with 1,000 orders and stopped the server halfway.
            Every order was refunded exactly once.
          </p>
          <p>Test payments, on one laptop. Cash you took at the door you give back yourself.</p>
        </div>
        <p className="sr-only">
          One press, and the refunds run down the queue until all 240 people have their money back.
        </p>
        <div aria-hidden className="refund-queue">
          <ConcertPoster stamp={isCancelled ? 'Cancelled' : undefined} />
          <ul>
            {VISIBLE_BUYERS.map((buyer) => (
              <li
                key={buyer}
                data-refunded={
                  refundedCount >= ((buyer + 1) * REFUND_COUNT) / VISIBLE_BUYERS.length
                }
                style={{ '--index': buyer } as CSSProperties}
              >
                <b className="tag figures">{CONCERT_FULL_PRICE} back</b>
                <Person look={guestLook(buyer, GROUND.PAPER)} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/** The button that was pressed is gone, so the keyboard goes on with the one in its place. */
const focusButton = (button: HTMLButtonElement | null) => button?.focus({ preventScroll: true });

const CancelQuestion = ({ onAnswer }: { onAnswer(stage: RefundStage): void }) => (
  <fieldset className="refund-question">
    <legend>Cancel {CONCERT.name}?</legend>
    <p>This cannot be undone.</p>
    <Button tone={BUTTON_TONE.PRIMARY} onClick={() => onAnswer(REFUND_STAGE.CONFIRMED)}>
      Cancel this event
    </Button>
    <Button ref={focusButton} className="btn-dark" onClick={() => onAnswer(REFUND_STAGE.KEPT)}>
      Keep it
    </Button>
  </fieldset>
);

const CancelButton = ({
  stage,
  isDisabled,
  onPress,
}: {
  stage: RefundStage;
  isDisabled: boolean;
  onPress(stage: RefundStage): void;
}) => {
  const isConfirmed = stage === REFUND_STAGE.CONFIRMED;
  return (
    <Button
      key={stage}
      ref={stage === REFUND_STAGE.SCROLLING ? undefined : focusButton}
      tone={BUTTON_TONE.PRIMARY}
      disabled={isDisabled}
      onClick={() => onPress(isConfirmed ? REFUND_STAGE.KEPT : REFUND_STAGE.ASKED)}
    >
      {isConfirmed ? 'Start over' : 'Cancel this event'}
    </Button>
  );
};
