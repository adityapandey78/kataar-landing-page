import type { Metadata } from 'next';
import { ButtonLink } from '@/common/components/button';
import { Person } from '@/modules/landing/components/person';

export const metadata: Metadata = { title: 'Not open yet', robots: { index: false } };

/** Where every button leads while there is no demo (`demoLink`). */
export default function Page() {
  return (
    <main className="dusk first-of-all">
      <div className="wide">
        <h1 className="display">You're early.</h1>
        <p className="say">Kataar is built, but not open yet. Every button will work from the day it opens. Until then there's nothing to buy and nothing to sign up for, but plenty to look at.</p>
        <div className="flex flex-wrap gap-3.5">
          <ButtonLink href="/everything" tone="rani">
            See what you get
          </ButtonLink>
          <ButtonLink href="/help" className="land-paper">
            Read the answers
          </ButtonLink>
        </div>
      </div>
      <Person />
    </main>
  );
}
