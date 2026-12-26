import type { Metadata } from 'next';
import { EverythingPage } from '@/modules/everything/pages/everything-page';

export const metadata: Metadata = {
  title: { absolute: 'Kataar: what you get when you buy or sell tickets' },
  description:
    'See the full price first, pick your exact seat, hear when tickets come back. Selling? Early bird prices, many dates, door sales, one-press refunds.',
};

const Page = () => <EverythingPage />;
export default Page;
