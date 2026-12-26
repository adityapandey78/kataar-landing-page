'use client';

import { gsap } from 'gsap';
import { Words } from '@/modules/landing/components/group';
import { Mail, Slip, UnclesPoster } from '@/modules/landing/components/printed';
import { STAMPED } from '@/modules/landing/components/steps';
import { UNCLE } from '@/modules/landing/constants';
import { happenAt, useScrollScene } from '@/modules/landing/hooks/use-scroll-scene';

const SUMS = [
  ['Ticket', '₹1,000.00'],
  ['Booking fee and GST', '₹35.40'],
] as const;

/** The worst that can happen to a ticket, and nothing is lost. */
export function CalledOff() {
  const scene = useScrollScene<HTMLElement>((section, { wide, scrub }) => {
    const stretch = wide ? { trigger: section, start: 'top 60%', end: 'bottom 85%' } : { trigger: section.querySelector('.called-off-paper')!, start: 'top 80%', end: 'bottom 90%' };
    gsap
      .timeline({ scrollTrigger: { ...stretch, scrub } })
      .from('.called-off-mail', { x: '60vw', duration: 0.3 }, 0.45)
      .set({}, {}, 1);
    happenAt(stretch, [
      [0.25, gsap.from('.called-off .stamp', { y: -10, opacity: 0, ...STAMPED })],
      [0.4, gsap.from('.called-off-note', { y: -10, opacity: 0, ...STAMPED })],
      [0.85, gsap.from('.called-off .slip p:last-child', { y: -10, opacity: 0, ...STAMPED })],
    ]);
  });
  return (
    <section ref={scene} aria-labelledby="off-title" className="on-paper called-off">
      <div className="scene">
        <Words id="off-title" title="Cancelled? You get every rupee back." says="The booking fee too, and you don't have to ask.">
          <p className="scene-small">Only moved to another day? Give your whole order back for the full price, booking fee included. You have 7 days, or until the show starts if that is sooner. Paid at the door? The organizer gives you that back.</p>
        </Words>
        <p className="sr-only">A concert is cancelled. An email arrives, and the full ₹1,035.40 goes back to the buyer.</p>
        <div aria-hidden className="called-off-paper">
          <UnclesPoster stamp="Cancelled">
            <b className="display called-off-note">Uncle has a cold.</b>
          </UnclesPoster>
          <Slip sums={SUMS} total={['Back to you', '₹1,035.40']} />
          <Mail subject={`${UNCLE.name} on 6 March is cancelled`} begins="You get all your money back: ₹1,035.40 is on its way to where you paid from." className="on-rani called-off-mail" />
        </div>
      </div>
    </section>
  );
}
