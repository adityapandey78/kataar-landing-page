import type { Metadata } from 'next';
import { ButtonLink } from '@/common/components/button';

export const metadata: Metadata = { title: 'Not open yet', robots: { index: false } };

/** Where every button leads while the app runs nowhere (`appLink`). */
export default function Page() {
  return (
    <main className="mx-auto max-w-[84rem] px-5 pt-32 pb-16 lg:px-10">
      <h1 className="display text-[clamp(3.75rem,10vw,9rem)]">Doors open soon.</h1>
      <p className="mt-6 mb-8 max-w-lg text-lg text-mute">Kataar is built, and not open yet. Until then, anybody can read the code.</p>
      <div className="flex flex-wrap gap-3.5">
        <ButtonLink href="/" tone="rani">
          Back to the queue
        </ButtonLink>
        <ButtonLink href="https://github.com/adityapandey78/kataar">See the code</ButtonLink>
      </div>
    </main>
  );
}
