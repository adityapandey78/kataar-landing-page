import type { Metadata } from 'next';
import { BuyersPage } from '@/modules/landing/pages/buyers-page';

export const metadata: Metadata = {
  title: { absolute: 'Kataar: find events in your city and book your seat' },
  description: 'Search events by city, date and category. Pick your exact seat on a live map, pay by UPI or card, and keep your ticket on your phone.',
};

export default function Page() {
  return <BuyersPage />;
}
