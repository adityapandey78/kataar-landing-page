'use client';

import { gsap } from 'gsap';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId } from 'react';
import { Person } from '@/common/components/person';
import { SoundSwitch } from '@/common/components/sound-switch';
import { FOOTER_GROUPS } from '@/common/constants/footer-links';
import { GROUND } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { guestLook } from '@/common/helpers/guest-look';
import { letterShadow } from '@/common/helpers/letter-shadow';
import { useScrollScene } from '@/common/hooks/use-scroll-scene';
import type { FooterGroup } from '@/common/types/components';
import '@/common/components/site-footer.css';

const LETTERS = [...'KATAAR'];
/** Letters this large show each step of their shadow as a stair, so the steps are small. */
const LETTER_SHADOW = letterShadow(0.0038, 12, [INK.PINK, INK.AMBER, INK.BLACK]);
const LETTERS_AT_ONCE = 3;

export const SiteFooter = () => {
  const path = usePathname();
  return <RisingFooter key={path} />;
};

/** Each page needs a new one: the scroll that plays it is measured once. */
const RisingFooter = () => {
  const footerRef = useScrollScene<HTMLElement>((footer, { scrub }) => {
    const rise = gsap.timeline({
      scrollTrigger: { trigger: footer, start: 'top 90%', end: 'bottom bottom', scrub },
    });
    for (const [index, letter] of footer.querySelectorAll('.letter').entries()) {
      rise.from(letter, { y: 48, duration: LETTERS_AT_ONCE }, index);
    }
  });
  return (
    <footer ref={footerRef} className="site-footer">
      <ul aria-hidden className={`${GROUND.BLUE} held-letters`}>
        {LETTERS.map((letter, index) => (
          // The letters stay where they are
          // oxlint-disable-next-line react/no-array-index-key
          <li key={index}>
            <b className="letter" style={{ textShadow: LETTER_SHADOW }}>
              {letter}
            </b>
            <Person look={guestLook(index + 1, GROUND.BLUE)} />
          </li>
        ))}
      </ul>
      <div className={`${GROUND.BLACK} site-footer-body`}>
        <div className="page-width site-footer-links">
          {FOOTER_GROUPS.map((group) => (
            <LinkGroup key={group.title} {...group} />
          ))}
        </div>
        <div className="page-width site-footer-note">
          <p>Kataar 2026. Not open yet.</p>
          <SoundSwitch />
        </div>
      </div>
    </footer>
  );
};

const LinkGroup = ({ title, links }: FooterGroup) => {
  const titleId = useId();
  return (
    <nav aria-labelledby={titleId}>
      <h2 id={titleId}>{title}</h2>
      {links.map(({ href, name, fullName }) => (
        <Link key={name} href={href} aria-label={fullName}>
          {name}
        </Link>
      ))}
    </nav>
  );
};
