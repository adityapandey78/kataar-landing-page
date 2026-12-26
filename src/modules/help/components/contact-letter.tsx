import type { CSSProperties } from 'react';
import { ButtonLink } from '@/common/components/button';
import { LogoMark } from '@/common/components/logo';
import { PersonHolding } from '@/common/components/person-holding';
import { GROUND } from '@/common/constants/ground';
import { INK } from '@/common/constants/ink';
import { BUTTON_TONE } from '@/common/constants/looks';
import { CONTACT_PART } from '@/common/constants/routes';
import { CONTACT_EMAIL, emailLink, ISSUES_URL, showEmailLink } from '@/common/helpers/contact';

const HOLDER_LOOK = { head: INK.MAROON, body: INK.VIOLET };

export const ContactLetter = () => (
  <section id={CONTACT_PART} aria-labelledby="contact-title">
    <PersonHolding look={HOLDER_LOOK} className="letter-holder">
      <div className={`${GROUND.PAPER} envelope`}>
        <span aria-hidden className="postage">
          <LogoMark />
        </span>
        <h2 id="contact-title" className="display">
          Write to a person
        </h2>
        {CONTACT_EMAIL ? <EmailAddress email={CONTACT_EMAIL} /> : <NoAddressYet />}
      </div>
    </PersonHolding>
  </section>
);

const EmailAddress = ({ email }: { email: string }) => (
  <>
    <a
      href={`mailto:${email}`}
      className="display envelope-address"
      style={{ '--letter-count': email.length } as CSSProperties}
    >
      {email}
    </a>
    <p className="envelope-text">A person reads it, and a person answers.</p>
    <p className="envelope-buttons">
      <ButtonLink href={emailLink(email, 'A question')} className="btn-dark">
        Ask a question
      </ButtonLink>
      <ButtonLink href={showEmailLink(email)} tone={BUTTON_TONE.PRIMARY}>
        I have a show
      </ButtonLink>
    </p>
  </>
);

const NoAddressYet = () => (
  <>
    <p className="envelope-text envelope-no-address">
      Our email address will stand here before the first ticket is sold. Today there is nothing to
      buy, so nothing can go wrong yet.
    </p>
    <p className="envelope-text">
      <a href={ISSUES_URL} className="underline underline-offset-4">
        Know GitHub? Leave us a note there.
      </a>
    </p>
  </>
);
