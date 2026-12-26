'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import { type CSSProperties, useState } from 'react';
import { Button } from '@/common/components/button';
import { ShowQueue } from '@/common/components/show-queue';
import { COMEDY_SHOW, STADIUM_CONCERT } from '@/common/constants/example-shows';
import { GROUND } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { BUTTON_TONE, VISITOR_LOOK } from '@/common/constants/looks';
import { HELP_TOPIC, ROUTE } from '@/common/constants/routes';
import { SOUND } from '@/common/constants/sounds';
import { LAST_OFFER, payOffer } from '@/common/helpers/pay-offer';
import { range } from '@/common/helpers/range';
import { walkIn } from '@/common/helpers/scroll-animation';
import { playSound } from '@/common/helpers/sound';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import type { PayToGoFirstProps, QueuedShow } from '@/common/types/components';
import type { PersonLook } from '@/common/types/helpers';
import '@/common/components/pay-to-go-first.css';

const BUNDLES_IN_ROW = range(3);
/** After each offer. The last one buries the poster. */
const MONEY_ROWS_AFTER_OFFER = [0, 1, 4, 11];
const MONEY_ROWS = range(MONEY_ROWS_AFTER_OFFER.at(-1)!);
const WALK_STEPS = 4;
const RICH_LOOK: PersonLook = { head: INK.YELLOW, body: INK.PAPER };

export const PayToGoFirst = ({ title, text, showsBefore, visitorShow }: PayToGoFirstProps) => {
  const [offersMade, setOffersMade] = useState(0);
  const { nextOffer, answer } = payOffer(offersMade, visitorShow?.name);
  const sceneRef = useScrollScene<HTMLElement>((section, { scrub }) => {
    const arrival = gsap.timeline({
      scrollTrigger: {
        trigger: section.querySelector('.queue'),
        start: 'top 95%',
        end: 'bottom bottom',
        scrub,
        invalidateOnRefresh: true,
      },
    });
    for (const [index, holder] of section.querySelectorAll('.poster-holder').entries()) {
      walkIn(arrival, holder, {
        from: '60vw',
        steps: WALK_STEPS,
        at: index * 0.08,
        duration: 0.68,
      });
    }
  });

  const makeOffer = () => {
    const isTakenBack = offersMade === LAST_OFFER;
    playSound(isTakenBack ? SOUND.DROP : SOUND.STAMP);
    setOffersMade(isTakenBack ? 0 : offersMade + 1);
  };

  const payingShow: QueuedShow = {
    ...STADIUM_CONCERT,
    place: showsBefore.length,
    look: RICH_LOOK,
    className: 'show-paying',
    extra: (
      <>
        <Sunglasses />
        <Money rowCount={MONEY_ROWS_AFTER_OFFER[offersMade]!} />
      </>
    ),
  };
  const waitingShows = showsBefore.map((show, place): QueuedShow =>
    visitorShow && show.id === COMEDY_SHOW.id
      ? {
          ...show,
          ...visitorShow,
          place,
          look: VISITOR_LOOK,
          className: 'show-visitors',
          extra: <b className="tag">You</b>,
        }
      : { ...show, place },
  );

  return (
    <section
      ref={sceneRef}
      aria-labelledby="pay-title"
      className={`${GROUND.BLUE} pay-to-go-first`}
    >
      <div className="pay-text">
        <h2 id="pay-title" className="display">
          {title}
        </h2>
        <div>
          <p className="lead">{text}</p>
          <div className="pay-controls">
            <Button tone={BUTTON_TONE.PRIMARY} onClick={makeOffer}>
              {nextOffer}
            </Button>
            <output>{answer}</output>
          </div>
          <p className="pay-note">
            Pretend money. Real money doesn't work here either.{' '}
            <Link href={`${ROUTE.HELP}#${HELP_TOPIC.FINDING}`}>How we order shows</Link>
          </p>
        </div>
      </div>
      <p className="sr-only">
        The queue of shows. The stadium concert at the back offers money to go first. No show moves.
      </p>
      <div className="queue">
        <div aria-hidden className="pavement" />
        <ShowQueue shows={[...waitingShows, payingShow]} ground={GROUND.BLUE} />
      </div>
    </section>
  );
};

const Sunglasses = () => (
  <svg viewBox="0 0 53 19" className="sunglasses">
    <path
      fill={INK.BLACK}
      d="M0 0H53V5L50 6C49 15 45 19 39 19S29 15 28 7H25C24 15 20 19 14 19S4 15 3 6L0 5Z"
    />
  </svg>
);

const Money = ({ rowCount }: { rowCount: number }) => (
  <div className="money">
    {MONEY_ROWS.map((row) => (
      <span
        key={row}
        data-fallen={row < rowCount}
        style={{ '--fall-order': fallOrder(row) } as CSSProperties}
      >
        {BUNDLES_IN_ROW.map((bundle) => (
          <i key={bundle}>₹</i>
        ))}
      </span>
    ))}
  </div>
);

const fallOrder = (row: number): number =>
  row - (MONEY_ROWS_AFTER_OFFER.findLast((rowsBefore) => rowsBefore <= row) ?? 0);
