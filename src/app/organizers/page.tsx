import type { Metadata } from 'next';
import { OrganizersPage } from '@/modules/landing/pages/organizers-page';

export const metadata: Metadata = {
  title: { absolute: 'Kataar: sell tickets for your show from your own page' },
  description: "Open your own store page, draw your venue, share one link and watch tickets sell live. Every order comes with the buyer's email.",
};

export default function Page() {
  return <OrganizersPage />;
}
