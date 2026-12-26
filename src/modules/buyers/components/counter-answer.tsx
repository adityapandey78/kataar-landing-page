import { Button } from '@/common/components/button';
import { formatCountdown } from '@/common/helpers/format';
import { seatName } from '@/common/helpers/seat-name';
import { CountdownStrokes } from '@/modules/buyers/components/countdown-strokes';
import { HOLD_SECONDS, SALE_ACTION, SALE_STAGE } from '@/modules/buyers/constants/sale';
import type { CounterAnswerProps } from '@/modules/buyers/types/components';

const TOO_LATE_TEXT = 'Somebody was quicker.';

export const CounterAnswer = (props: CounterAnswerProps) => {
  const { sale, onAnswer } = props;
  switch (sale.stage) {
    case SALE_STAGE.HELD:
      return <HeldAnswer {...props} />;
    case SALE_STAGE.CHOOSING:
      return <ChoosingAnswer {...props} />;
    case SALE_STAGE.PAID:
      return (
        <>
          <p className="booth-message">{seatName(sale.visitorSeat!)} is yours.</p>
          <Button className="btn-dark" onClick={() => onAnswer(SALE_ACTION.RESTART)}>
            Start over
          </Button>
        </>
      );
    case SALE_STAGE.LAPSED:
      return <p className="booth-message">Time is up. The seat is free again.</p>;
  }
};

const HeldAnswer = ({ sale: { secondsLeft }, wasTooLate, onAnswer }: CounterAnswerProps) => (
  <>
    <p className="booth-message">
      {wasTooLate ? TOO_LATE_TEXT : 'Held for you.'}
      <span role="timer" className="display figures">
        {formatCountdown(secondsLeft)}
      </span>
    </p>
    <CountdownStrokes shareLeft={secondsLeft / HOLD_SECONDS} />
    <Button className="btn-dark" onClick={() => onAnswer(SALE_ACTION.PAY)}>
      Pay with pretend money
    </Button>
    <button
      type="button"
      className="min-h-11 font-bold underline underline-offset-4"
      onClick={() => onAnswer(SALE_ACTION.RELEASE)}
    >
      Let it go
    </button>
  </>
);

const ChoosingAnswer = ({ sale: { visitorSeat }, wasTooLate, onAnswer }: CounterAnswerProps) => {
  const seatText =
    visitorSeat === null ? 'Pick a free seat.' : `${seatName(visitorSeat)}. It is free.`;
  return (
    <>
      <p className="booth-message">{wasTooLate ? TOO_LATE_TEXT : seatText}</p>
      {visitorSeat !== null && (
        <Button className="btn-dark" onClick={() => onAnswer(SALE_ACTION.HOLD)}>
          Hold this seat
        </Button>
      )}
    </>
  );
};
