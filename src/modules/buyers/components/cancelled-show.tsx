'use client';

import { gsap } from 'gsap';
import { ConcertPoster } from '@/common/components/concert-poster';
import { EmailCard } from '@/common/components/email-card';
import { PaymentSlip } from '@/common/components/payment-slip';
import { SceneText } from '@/common/components/scene-text';
import { CONCERT } from '@/common/constants/example-shows';
import { GROUND } from '@/common/constants/ground';
import { CONCERT_FULL_PRICE, CONCERT_SLIP_LINES } from '@/common/helpers/concert-price';
import { fillStretch, playMoments, stampDown } from '@/common/helpers/scroll-animation';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import '@/modules/buyers/components/cancelled-show.css';

export const CancelledShow = () => {
  const sceneRef = useScrollScene<HTMLElement>((section, { isWide, scrub }) => {
    const stretch = isWide
      ? { trigger: section, start: 'top 60%', end: 'bottom 85%' }
      : {
          trigger: section.querySelector('.cancelled-show-papers')!,
          start: 'top 80%',
          end: 'bottom 90%',
        };
    const emailArrives = gsap.timeline({ scrollTrigger: { ...stretch, scrub } });
    emailArrives.from('.cancelled-show-email', { x: '60vw', duration: 0.3 }, 0.45);
    fillStretch(emailArrives);
    playMoments(stretch, [
      { at: 0.25, animation: stampDown('.cancelled-show .stamp') },
      { at: 0.4, animation: stampDown('.cancelled-show-note') },
      { at: 0.85, animation: stampDown('.cancelled-show .payment-slip p:last-child') },
    ]);
  });
  return (
    <section
      ref={sceneRef}
      aria-labelledby="cancelled-title"
      className={`${GROUND.PAPER} cancelled-show`}
    >
      <div className="scene">
        <SceneText
          titleId="cancelled-title"
          title="Cancelled? You get every rupee back."
          text="The booking fee too, and you don't have to ask."
        >
          <p className="scene-note">
            Only moved to another day? Give your whole order back for the full price, booking fee
            included. You have 7 days, or until the show starts if that is sooner. Paid at the door?
            The organizer gives you that back.
          </p>
        </SceneText>
        <p className="sr-only">
          A concert is cancelled. An email arrives, and the full {CONCERT_FULL_PRICE} goes back to
          the buyer.
        </p>
        <div aria-hidden className="cancelled-show-papers">
          <ConcertPoster stamp="Cancelled">
            <b className="display cancelled-show-note">Uncle has a cold.</b>
          </ConcertPoster>
          <PaymentSlip lines={CONCERT_SLIP_LINES} total={['Back to you', CONCERT_FULL_PRICE]} />
          <EmailCard
            subject={`${CONCERT.name} on 6 March is cancelled`}
            text={`You get all your money back: ${CONCERT_FULL_PRICE} is on its way to where you paid from.`}
            className={`${GROUND.BLUE} cancelled-show-email`}
          />
        </div>
      </div>
    </section>
  );
};
