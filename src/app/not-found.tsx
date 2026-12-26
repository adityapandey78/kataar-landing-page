import type { Metadata } from 'next';
import { ButtonLink } from '@/common/components/button';

export const metadata: Metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <main className="night first-of-all">
      <div className="wide">
        <h1 className="display">We could not find this page</h1>
        <p className="say">The link may be old, or have a letter missing.</p>
        <ButtonLink href="/" tone="rani">
          Go to Kataar
        </ButtonLink>
      </div>
    </main>
  );
}
