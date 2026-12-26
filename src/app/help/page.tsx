import type { Metadata } from 'next';
import { HelpPage } from '@/modules/help/pages/help-page';

export const metadata: Metadata = {
  title: { absolute: 'Kataar help: fees, refunds, selling and contact' },
  description:
    'Short answers about Kataar: what a ticket costs, what happens when a show is cancelled, which show stands first, how selling works, and how to reach us.',
};

const Page = () => <HelpPage />;
export default Page;
