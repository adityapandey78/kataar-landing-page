import type { Metadata } from 'next';
import { OrganizersPage } from '@/modules/organizers/pages/organizers-page';

export const metadata: Metadata = {
  title: { absolute: 'Kataar: sell tickets for your show from your own page' },
  description:
    'Your own ticket page and the email of everyone who buys, for 2% of each ticket plus GST. Nobody can pay to stand in front of you. Not open yet.',
};

const Page = () => <OrganizersPage />;
export default Page;
