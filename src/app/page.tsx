import type { Metadata } from 'next';
import { BuyersPage } from '@/modules/landing/pages/buyers-page';

export const metadata: Metadata = {
  title: { absolute: 'Kataar: find a show, the soonest first' },
  description: 'A ticket site where the shows stand in a queue, and nobody can pay to go first. See the full price and the age limit before you pay. Not open yet.',
};

export default function Page() {
  return <BuyersPage />;
}
